import java.io.*;
import java.util.*;

interface Clock {
    long now();
}

class Store {
    private static class Entry {
        final String value;
        final long deadline;

        Entry(String value, long deadline) {
            this.value = value;
            this.deadline = deadline;
        }
    }

    private final Clock clock;
    private final Map<String, Entry> entries = new TreeMap<>();
    // for each open transaction: key -> the entry before it, or null
    private final Deque<Map<String, Entry>> open = new ArrayDeque<>();

    Store(Clock clock) { this.clock = clock; }

    void set(String key, String value) { change(key, new Entry(value, Long.MAX_VALUE)); }

    void setFor(String key, String value, long seconds) {
        change(key, new Entry(value, clock.now() + seconds));
    }

    String get(String key) { return isThere(key) ? entries.get(key).value : ""; }

    boolean remove(String key) {
        boolean there = isThere(key);
        if (there) change(key, null);
        return there;
    }

    List<String> keys() {
        List<String> result = new ArrayList<>();
        for (String key : entries.keySet()) if (isThere(key)) result.add(key);
        return result;
    }

    void begin() { open.push(new HashMap<>()); }

    boolean commit() {
        if (open.isEmpty()) return false;
        Map<String, Entry> notes = open.pop();
        if (!open.isEmpty()) notes.forEach(this::note);
        return true;
    }

    boolean rollback() {
        if (open.isEmpty()) return false;
        open.pop().forEach(this::put);
        return true;
    }

    private boolean isThere(String key) {
        Entry entry = entries.get(key);
        return entry != null && clock.now() < entry.deadline;
    }

    private void change(String key, Entry entry) {
        if (!open.isEmpty()) note(key, entries.get(key));
        put(key, entry);
    }

    // not putIfAbsent: it would overwrite a note that says "nothing was here"
    private void note(String key, Entry before) {
        if (!open.peek().containsKey(key)) open.peek().put(key, before);
    }

    private void put(String key, Entry entry) {
        if (entry == null) entries.remove(key);
        else entries.put(key, entry);
    }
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
