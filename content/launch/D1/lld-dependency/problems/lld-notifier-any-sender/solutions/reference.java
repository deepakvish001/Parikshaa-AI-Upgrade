import java.io.*;
import java.util.*;

interface Sender {
    boolean send(String to, String text);
}

class OrderNotifier {
    private static class Message {
        final String to, text;

        Message(String to, String text) {
            this.to = to;
            this.text = text;
        }
    }

    private final Sender sender;
    private final Map<String, Set<String>> followers = new HashMap<>();
    private final Map<String, String> statuses = new HashMap<>();
    private List<Message> waiting = new ArrayList<>();

    OrderNotifier(Sender sender) { this.sender = sender; }

    boolean follow(String order, String person) {
        return followers.computeIfAbsent(order, k -> new LinkedHashSet<>()).add(person);
    }

    int change(String order, String status) {
        if (status.equals(statuses.put(order, status))) return 0;
        List<Message> messages = new ArrayList<>();
        for (String person : followers.getOrDefault(order, Set.of())) {
            messages.add(new Message(person, order + " is " + status));
        }
        return deliver(messages);
    }

    int retry() {
        List<Message> again = waiting;
        waiting = new ArrayList<>();
        return deliver(again);
    }

    int waiting() { return waiting.size(); }

    private int deliver(List<Message> messages) {
        int delivered = 0;
        for (Message m : messages) {
            if (sender.send(m.to, m.text)) delivered++;
            else waiting.add(m);
        }
        return delivered;
    }
}

// ---- The program around your classes. ----
class FakeSender implements Sender {
    final List<String> calls = new ArrayList<>();
    final Set<String> off = new HashSet<>();

    public boolean send(String to, String text) {
        calls.add(to + ": " + text);
        return !off.contains(to);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        FakeSender fake = new FakeSender();
        OrderNotifier notifier = new OrderNotifier(fake);
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "off" -> fake.off.add(in.next());
                case "on" -> fake.off.remove(in.next());
                case "follow" -> out.append(notifier.follow(in.next(), in.next()) ? "yes\n" : "no\n");
                case "change" -> out.append(notifier.change(in.next(), in.next())).append('\n');
                case "log" -> {
                    out.append(fake.calls.isEmpty() ? "-" : String.join(", ", fake.calls)).append('\n');
                    fake.calls.clear();
                }
                case "retry" -> out.append(notifier.retry()).append('\n');
                default -> out.append(notifier.waiting()).append('\n');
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
