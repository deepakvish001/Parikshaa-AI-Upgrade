import java.io.*;
import java.util.*;

interface Wire {
    void put(String line);
}

interface Channel {
    boolean send(String to, String text);
}

interface Message {
    boolean send(String to, String text);

    default int waiting(String to) { return 0; }
}

class SmsChannel implements Channel {
    private static final int PART = 16;
    private final Wire wire;

    SmsChannel(Wire wire) { this.wire = wire; }

    public boolean send(String to, String text) {
        for (int i = 0; i < text.length(); i += PART) {
            wire.put("sms " + to + " [" + text.substring(i, Math.min(text.length(), i + PART)) + "]");
        }
        return true;
    }
}

class MailChannel implements Channel {
    private final Wire wire;

    MailChannel(Wire wire) { this.wire = wire; }

    public boolean send(String to, String text) {
        wire.put("mail " + to + " " + text.length() + " [" + text + "]");
        return true;
    }
}

class PlainMessage implements Message {
    private final Channel channel;

    PlainMessage(Channel channel) { this.channel = channel; }

    public boolean send(String to, String text) { return channel.send(to, text); }
}

class UrgentMessage implements Message {
    private final Channel channel;
    private final int tries;

    UrgentMessage(Channel channel, int tries) {
        this.channel = channel;
        this.tries = tries;
    }

    public boolean send(String to, String text) {
        for (int i = 0; i < tries; i++) {
            if (channel.send(to, "URGENT " + text)) return true;
        }
        return false;
    }
}

class DigestMessage implements Message {
    private final Channel channel;
    private final int size;
    private final Map<String, List<String>> texts = new HashMap<>();

    DigestMessage(Channel channel, int size) {
        this.channel = channel;
        this.size = size;
    }

    public boolean send(String to, String text) {
        List<String> mine = texts.computeIfAbsent(to, k -> new ArrayList<>());
        mine.add(text);
        if (mine.size() < size) return true;
        boolean sent = channel.send(to, String.join(" / ", mine));
        if (sent) mine.clear();
        return sent;
    }

    public int waiting(String to) { return texts.getOrDefault(to, List.of()).size(); }
}

// ---- The program around your classes. ----
class RadioChannel implements Channel {
    private final Wire wire;
    private int calls = 0;

    RadioChannel(Wire wire) { this.wire = wire; }

    public boolean send(String to, String text) {
        boolean good = ++calls % 3 != 0;
        wire.put(good ? "radio " + to + " [" + text + "]" : "radio lost " + to);
        return good;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Wire wire = line -> out.append(line).append('\n');
        Map<String, Channel> channels = new HashMap<>();
        Map<String, Message> messages = new HashMap<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().trim().split(" ", 4);
            switch (w[0]) {
                case "channel" -> channels.put(w[1], w[2].equals("sms") ? new SmsChannel(wire)
                        : w[2].equals("mail") ? new MailChannel(wire) : new RadioChannel(wire));
                case "plain" -> messages.put(w[1], new PlainMessage(channels.get(w[2])));
                case "urgent" -> messages.put(w[1], new UrgentMessage(channels.get(w[2]), Integer.parseInt(w[3])));
                case "digest" -> messages.put(w[1], new DigestMessage(channels.get(w[2]), Integer.parseInt(w[3])));
                case "send" -> {
                    boolean sent = messages.get(w[1]).send(w[2], w[3]);
                    out.append(sent ? "yes\n" : "no\n");
                }
                default -> out.append(messages.get(w[1]).waiting(w[2])).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
