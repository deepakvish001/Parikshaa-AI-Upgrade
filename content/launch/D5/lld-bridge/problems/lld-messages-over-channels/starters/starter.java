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
    SmsChannel(Wire wire) {} // TODO

    public boolean send(String to, String text) { return false; }
}

class MailChannel implements Channel {
    MailChannel(Wire wire) {}

    public boolean send(String to, String text) { return false; }
}

class PlainMessage implements Message {
    PlainMessage(Channel channel) {}

    public boolean send(String to, String text) { return false; }
}

class UrgentMessage implements Message {
    UrgentMessage(Channel channel, int tries) {}

    public boolean send(String to, String text) { return false; }
}

class DigestMessage implements Message {
    DigestMessage(Channel channel, int size) {}

    public boolean send(String to, String text) { return false; }

    public int waiting(String to) { return 0; }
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
