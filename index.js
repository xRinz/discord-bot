const {
    Client,
    GatewayIntentBits
} = require('discord.js');

const {
    joinVoiceChannel
} = require('@discordjs/voice');

const TOKEN = 'MTUxMDg1NTI0NTAzNzY5OTEyMg.Gec5H7.EkfaTfPAG-sQT9B0jnN3_0xHqYHxBljVadJcUg';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates
    ]
});

let connection = null;

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    if (message.content === '!join') {
        const channel = message.member.voice.channel;

        if (!channel) {
            return message.reply(
                'Masuk ke voice channel dulu.'
            );
        }

        connection = joinVoiceChannel({
            channelId: channel.id,
            guildId: channel.guild.id,
            adapterCreator: channel.guild.voiceAdapterCreator,
            selfDeaf: false
        });

        message.reply('Bot masuk ke voice channel.');
    }

    if (message.content === '!stop') {
        if (connection) {
            connection.destroy();
            connection = null;
        }

        message.reply('Bot berhenti.');
    }
});

client.once('ready', () => {
    console.log(`Bot aktif: ${client.user.tag}`);
});

client.login(TOKEN);