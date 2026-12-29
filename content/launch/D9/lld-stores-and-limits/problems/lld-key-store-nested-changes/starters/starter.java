import java.io.*;
import java.util.*;

interface Clock {
    long now();
}

class Store {
    Store(Clock clock) {} // TODO

    void set(String key, String value) {}

    void setFor(String key, String value, long seconds) {}

    String get(String key) { return ""; }

    boolean remove(String key) { return false; }

    List<String> keys() { return new ArrayList<>(); }

    void begin() {}

    boolean commit() { return false; }

    boolean rollback() { return false; }
}

// ---- The program around your classes. ----
class HandClock implements Clock {
    long time = 0;

    public long now() { return time; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        HandClock clock = new HandClock();
        Store a = new Store(clock), b = new Store(clock);
        for (int q = in.nextInt(); q > 0; q--) {
            String who = in.next();
            if (who.equals("tick")) {
                clock.time += in.nextLong();
                continue;
            }
            Store store = who.equals("a") ? a : b;
            switch (in.next()) {
                case "set" -> store.set(in.next(), in.next());
                case "setfor" -> {
                    String key = in.next();
                    long seconds = in.nextLong();
                    store.setFor(key, in.next(), seconds);
                }
                case "get" -> {
                    String value = store.get(in.next());
                    out.append(value.isEmpty() ? "none" : value).append('\n');
                }
                case "keys" -> {
                    List<String> keys = store.keys();
                    out.append(keys.isEmpty() ? "-" : String.join(" ", keys)).append('\n');
                    keys.clear();
                }
                case "begin" -> store.begin();
                case "remove" -> out.append(store.remove(in.next()) ? "yes\n" : "no\n");
                case "commit" -> out.append(store.commit() ? "yes\n" : "no\n");
                default -> out.append(store.rollback() ? "yes\n" : "no\n");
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
