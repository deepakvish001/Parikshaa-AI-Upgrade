import java.io.*;
import java.util.*;

class Store {
    private final Map<String, Integer> values = new HashMap<>();

    boolean has(String key) { return values.containsKey(key); }

    int get(String key) { return values.getOrDefault(key, 0); }

    void set(String key, int value) { values.put(key, value); }

    void remove(String key) { values.remove(key); }
}

interface Change {
    boolean apply(Store store);
    void undo(Store store);
}

class Put implements Change {
    private final String key;
    private final int value;
    private boolean wasThere;
    private int old;

    Put(String key, int value) {
        this.key = key;
        this.value = value;
    }

    public boolean apply(Store store) {
        wasThere = store.has(key);
        old = store.get(key);
        store.set(key, value);
        return true;
    }

    public void undo(Store store) {
        if (wasThere) store.set(key, old);
        else store.remove(key);
    }
}

class Take implements Change {
    private final String key;
    private final int amount;

    Take(String key, int amount) {
        this.key = key;
        this.amount = amount;
    }

    public boolean apply(Store store) {
        if (!store.has(key) || store.get(key) < amount) return false;
        store.set(key, store.get(key) - amount);
        return true;
    }

    public void undo(Store store) { store.set(key, store.get(key) + amount); }
}

class Transaction {
    private final Store store;
    private final List<Change> queue = new ArrayList<>();
    private String state = "open";

    Transaction(Store store) { this.store = store; }

    boolean add(Change change) {
        if (!state.equals("open")) return false;
        queue.add(change);
        return true;
    }

    boolean commit() {
        if (!state.equals("open")) return false;
        Deque<Change> made = new ArrayDeque<>();
        for (Change change : queue) {
            if (!change.apply(store)) {
                while (!made.isEmpty()) made.pop().undo(store);
                state = "failed";
                return false;
            }
            made.push(change);
        }
        state = "committed";
        return true;
    }

    boolean rollback() {
        if (!state.equals("open")) return false;
        queue.clear();
        state = "cancelled";
        return true;
    }

    String state() { return state; }
}

// ---- The program around your classes. ----
class Note implements Change {
    private final String word;
    private final boolean ok;
    private final List<String> diary;

    Note(String word, boolean ok, List<String> diary) {
        this.word = word;
        this.ok = ok;
        this.diary = diary;
    }

    public boolean apply(Store store) {
        diary.add(ok ? word : "no-" + word);
        return ok;
    }

    public void undo(Store store) { diary.add("back-" + word); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Store store = new Store();
        List<String> diary = new ArrayList<>();
        Map<String, Transaction> all = new HashMap<>();
        for (String t : List.of("a", "b", "c")) all.put(t, new Transaction(store));
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            if (name.equals("diary")) {
                out.append(diary.isEmpty() ? "-" : String.join(" ", diary)).append('\n');
                diary.clear();
                continue;
            }
            String t = in.next();
            if (name.equals("begin")) {
                all.put(t, new Transaction(store));
                continue;
            }
            Transaction now = all.get(t);
            out.append(switch (name) {
                case "get" -> store.has(t) ? "" + store.get(t) : "none";
                case "state" -> now.state();
                case "commit" -> now.commit() ? "yes" : "no";
                case "rollback" -> now.rollback() ? "yes" : "no";
                case "put" -> now.add(new Put(in.next(), in.nextInt())) ? "queued" : "closed";
                case "take" -> now.add(new Take(in.next(), in.nextInt())) ? "queued" : "closed";
                default -> now.add(new Note(in.next(), in.next().equals("yes"), diary)) ? "queued" : "closed";
            }).append('\n');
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
