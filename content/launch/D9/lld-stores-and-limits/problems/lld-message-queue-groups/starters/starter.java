import java.io.*;
import java.util.*;

class Message {
    final int id;
    final String text;

    Message(int id, String text) {
        this.id = id;
        this.text = text;
    }
}

interface RetryRule {
    long waitAfter(int tries);
}

interface DeadBox {
    void take(String topic, String group, Message message);
}

class Broker {
    Broker(int maxTries, RetryRule retryRule, DeadBox deadBox) {} // TODO

    boolean subscribe(String topic, String group) { return false; }

    int publish(String topic, String text) { return 0; }

    Message poll(String topic, String group, long now) { return null; }

    boolean ack(String topic, String group, int id) { return false; }

    boolean fail(String topic, String group, int id, long now) { return false; }

    int pending(String topic, String group) { return 0; }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        DeadBox box = (topic, group, message) -> out.append("dead ").append(topic).append(' ').append(group)
                .append(' ').append(message.id).append(' ').append(message.text).append('\n');
        Broker broker = null;
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("new")) {
                int maxTries = in.nextInt();
                boolean same = in.next().equals("same");
                long seconds = in.nextLong();
                broker = new Broker(maxTries, tries -> same ? seconds : seconds << (tries - 1), box);
                continue;
            }
            String topic = in.next(), group = in.next();
            switch (name) {
                case "pub" -> out.append(broker.publish(topic, group));
                case "sub" -> out.append(broker.subscribe(topic, group) ? "yes" : "no");
                case "ack" -> out.append(broker.ack(topic, group, in.nextInt()) ? "yes" : "no");
                case "fail" -> {
                    boolean ok = broker.fail(topic, group, in.nextInt(), in.nextLong());
                    out.append(ok ? "yes" : "no");
                }
                case "poll" -> {
                    Message message = broker.poll(topic, group, in.nextLong());
                    out.append(message == null ? "-" : message.id + " " + message.text);
                }
                default -> out.append(broker.pending(topic, group));
            }
            out.append('\n');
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
