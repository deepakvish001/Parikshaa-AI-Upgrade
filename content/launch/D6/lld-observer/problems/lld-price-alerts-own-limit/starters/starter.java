import java.io.*;
import java.util.*;

interface PriceWatcher {
    void priceChanged(String item, int price);
}

interface Outbox {
    void send(String name, String item, int price);
}

class LimitAlert implements PriceWatcher {
    LimitAlert(String name, int limit, Outbox outbox) {} // TODO

    public void priceChanged(String item, int price) {}
}

class PriceBoard {
    boolean watch(String item, PriceWatcher watcher) { return false; }

    boolean unwatch(String item, PriceWatcher watcher) { return false; }

    boolean setPrice(String item, int price) { return false; }
}

// ---- The program around your classes. ----
class Notes implements Outbox {
    final List<String> sent = new ArrayList<>();

    public void send(String name, String item, int price) { sent.add(name + ":" + item + ":" + price); }
}

class Echo implements PriceWatcher {
    private final String name;
    private final Outbox outbox;

    Echo(String name, Outbox outbox) {
        this.name = name;
        this.outbox = outbox;
    }

    public void priceChanged(String item, int price) { outbox.send(name, item, price); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        PriceBoard board = new PriceBoard();
        Notes notes = new Notes();
        Map<String, PriceWatcher> people = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), first = in.next();
            switch (command) {
                case "limit" -> people.put(first, new LimitAlert(first, in.nextInt(), notes));
                case "echo" -> people.put(first, new Echo(first, notes));
                case "watch" -> out.append(board.watch(in.next(), people.get(first)) ? "yes\n" : "no\n");
                case "unwatch" -> out.append(board.unwatch(in.next(), people.get(first)) ? "yes\n" : "no\n");
                default -> {
                    notes.sent.clear();
                    if (!board.setPrice(first, in.nextInt())) notes.sent.add(0, "same");
                    out.append(notes.sent.isEmpty() ? "-" : String.join(" ", notes.sent)).append('\n');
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
