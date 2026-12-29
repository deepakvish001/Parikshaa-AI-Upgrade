import java.io.*;
import java.util.*;

interface Sender {
    boolean send(String to, String text);
}

class OrderNotifier {
    OrderNotifier(Sender sender) {} // TODO

    boolean follow(String order, String person) { return false; }

    int change(String order, String status) { return 0; }

    int retry() { return 0; }

    int waiting() { return 0; }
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
