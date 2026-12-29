import java.io.*;
import java.util.*;

interface Sender {
    void send(String user, List<String> texts);
}

interface Rule {
    int releaseAt(int now);
}

class QuietHours implements Rule {
    QuietHours(int from, int to) {} // TODO: messages wait from minute from to minute to

    public int releaseAt(int now) { return now; }
}

class DailyDigest implements Rule {
    DailyDigest(int at) {} // new: messages wait for minute at

    public int releaseAt(int now) { return now; }
}

class Notifier {
    Sender sender;
    Map<String, Set<String>> topics = new LinkedHashMap<>(); // user -> the topics followed

    Notifier(Sender sender) { this.sender = sender; }

    boolean follow(String user, String topic) {
        if (!topics.containsKey(user)) topics.put(user, new HashSet<>());
        return topics.get(user).add(topic);
    }

    boolean unfollow(String user, String topic) {
        if (!topics.containsKey(user)) return false;
        return topics.get(user).remove(topic);
    }

    void publish(int now, String topic, String text, boolean urgent) {
        for (String user : topics.keySet()) {
            if (topics.get(user).contains(topic)) {
                sender.send(user, List.of(text));
            }
        }
    }

    void addRule(String user, Rule rule) {} // new

    void tick(int now) {} // new

    int waiting(String user) { return 0; } // new
}

// ---- The program around your classes. ----
class EverySlot implements Rule {
    private final int step;

    EverySlot(int step) { this.step = step; }

    public int releaseAt(int now) { return (now + step - 1) / step * step; }
}

class Record implements Sender {
    final List<String> calls = new ArrayList<>();

    public void send(String user, List<String> texts) { calls.add(user + ":" + String.join(",", texts)); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Record record = new Record();
        Notifier notifier = new Notifier(record);
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            switch (command) {
                case "follow" -> out.append(notifier.follow(in.next(), in.next()) ? "yes\n" : "no\n");
                case "unfollow" -> out.append(notifier.unfollow(in.next(), in.next()) ? "yes\n" : "no\n");
                case "quiet" -> notifier.addRule(in.next(), new QuietHours(in.nextInt(), in.nextInt()));
                case "digest" -> notifier.addRule(in.next(), new DailyDigest(in.nextInt()));
                case "every" -> notifier.addRule(in.next(), new EverySlot(in.nextInt()));
                case "waiting" -> out.append(notifier.waiting(in.next())).append('\n');
                default -> {
                    int now = in.nextInt();
                    if (command.equals("tick")) notifier.tick(now);
                    else notifier.publish(now, in.next(), in.next(), command.equals("urgent"));
                    out.append(record.calls.isEmpty() ? "-" : String.join(" ", record.calls)).append('\n');
                    record.calls.clear();
                }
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
