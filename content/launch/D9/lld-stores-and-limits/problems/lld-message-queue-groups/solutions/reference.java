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

class Entry {
    final Message message;
    int tries = 0;
    long readyAt = 0;

    Entry(Message message) { this.message = message; }
}

/** What one group still has to do in one topic. */
class Line {
    private final TreeMap<Integer, Entry> waiting = new TreeMap<>();
    private final Map<Integer, Entry> out = new HashMap<>();

    void add(Message message) { waiting.put(message.id, new Entry(message)); }

    Message next(long now) {
        for (Entry entry : waiting.values()) {
            if (entry.readyAt > now) continue;
            waiting.remove(entry.message.id);
            entry.tries++;
            out.put(entry.message.id, entry);
            return entry.message;
        }
        return null;
    }

    Entry takeBack(int id) { return out.remove(id); }

    void waitUntil(Entry entry, long time) {
        entry.readyAt = time;
        waiting.put(entry.message.id, entry);
    }

    int size() { return waiting.size() + out.size(); }
}

class Broker {
    private final int maxTries;
    private final RetryRule retryRule;
    private final DeadBox deadBox;
    private final Map<String, Map<String, Line>> topics = new HashMap<>();
    private int lastId = 0;

    Broker(int maxTries, RetryRule retryRule, DeadBox deadBox) {
        this.maxTries = maxTries;
        this.retryRule = retryRule;
        this.deadBox = deadBox;
    }

    private Line line(String topic, String group) {
        Line line = topics.getOrDefault(topic, Map.of()).get(group);
        return line == null ? new Line() : line;
    }

    boolean subscribe(String topic, String group) {
        return topics.computeIfAbsent(topic, t -> new HashMap<>()).putIfAbsent(group, new Line()) == null;
    }

    int publish(String topic, String text) {
        Message message = new Message(++lastId, text);
        for (Line line : topics.getOrDefault(topic, Map.of()).values()) line.add(message);
        return message.id;
    }

    Message poll(String topic, String group, long now) { return line(topic, group).next(now); }

    boolean ack(String topic, String group, int id) { return line(topic, group).takeBack(id) != null; }

    boolean fail(String topic, String group, int id, long now) {
        Line line = line(topic, group);
        Entry entry = line.takeBack(id);
        if (entry == null) return false;
        if (entry.tries >= maxTries) deadBox.take(topic, group, entry.message);
        else line.waitUntil(entry, now + retryRule.waitAfter(entry.tries));
        return true;
    }

    int pending(String topic, String group) { return line(topic, group).size(); }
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
