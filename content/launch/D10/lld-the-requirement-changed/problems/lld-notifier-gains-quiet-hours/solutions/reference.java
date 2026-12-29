import java.io.*;
import java.util.*;

interface Sender {
    void send(String user, List<String> texts);
}

interface Rule {
    int releaseAt(int now);
}

class QuietHours implements Rule {
    private final int from, length;

    QuietHours(int from, int to) {
        this.from = from;
        this.length = (to - from + 1440) % 1440;
    }

    public int releaseAt(int now) {
        int into = (now % 1440 - from + 1440) % 1440;
        return into < length ? now + length - into : now;
    }
}

class DailyDigest implements Rule {
    private final int at;

    DailyDigest(int at) { this.at = at; }

    public int releaseAt(int now) { return now + (at - now % 1440 + 1440) % 1440; }
}

class Person {
    static class Waiting {
        final int minute;
        final String text;

        Waiting(int minute, String text) {
            this.minute = minute;
            this.text = text;
        }
    }

    final Set<String> topics = new HashSet<>();
    final List<Rule> rules = new ArrayList<>();
    final List<Waiting> waiting = new ArrayList<>();

    int release(int now) {
        int minute = now;
        for (Rule rule : rules) minute = rule.releaseAt(minute);
        return minute;
    }
}

class Notifier {
    private final Sender sender;
    private final Map<String, Person> people = new LinkedHashMap<>();

    Notifier(Sender sender) { this.sender = sender; }

    private Person person(String user) { return people.computeIfAbsent(user, u -> new Person()); }

    boolean follow(String user, String topic) { return person(user).topics.add(topic); }

    boolean unfollow(String user, String topic) {
        return people.containsKey(user) && people.get(user).topics.remove(topic);
    }

    void addRule(String user, Rule rule) { person(user).rules.add(rule); }

    void publish(int now, String topic, String text, boolean urgent) {
        for (Person p : people.values())
            if (p.topics.contains(topic)) p.waiting.add(new Person.Waiting(urgent ? now : p.release(now), text));
        tick(now);
    }

    void tick(int now) {
        for (var e : people.entrySet()) {
            List<String> ready = new ArrayList<>();
            for (Person.Waiting w : e.getValue().waiting) if (w.minute <= now) ready.add(w.text);
            if (ready.isEmpty()) continue;
            e.getValue().waiting.removeIf(w -> w.minute <= now);
            sender.send(e.getKey(), ready);
        }
    }

    int waiting(String user) { return people.containsKey(user) ? people.get(user).waiting.size() : 0; }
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
