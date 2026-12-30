import java.io.*;
import java.util.*;

/** What begin returns: ("done", answer), ("wait", 0) or ("run", n). */
record Reply(String word, Object value) {}

class Desk {
    /** What a key holds in the store. Since is -1 when the last run has failed. */
    record Value(int n, int since, String answer) {}

    private final Store<Value> store;
    private final int lease;

    Desk(Store<Value> store, int lease) {
        this.store = store;
        this.lease = lease;
    }

    Reply begin(int now, String key) {
        while (true) {
            Value old = store.get(key);
            int n = old == null ? 1 : old.n() + 1;
            if (old != null && old.answer() != null) return new Reply("done", old.answer());
            if (old != null && old.since() >= 0 && now - old.since() < lease) return new Reply("wait", 0);
            if (store.swap(key, old, new Value(n, now, null))) return new Reply("run", n);
        }
    }

    boolean finish(String key, int n, String answer) {
        Value old = store.get(key);
        return old.n() == n && store.swap(key, old, new Value(n, -1, answer));
    }
}

// ---- The program around your class. ----
class Store<V> {
    private final Map<String, V> values = new HashMap<>();
    Runnable meanwhile;

    V get(String key) {
        return values.get(key);
    }

    boolean swap(String key, V old, V next) {
        otherServer();
        if (!Objects.equals(values.get(key), old)) return false;
        values.put(key, next);
        return true;
    }

    void otherServer() {
        Runnable act = meanwhile;
        meanwhile = null;
        if (act != null) act.run();
    }
}

public class Main {
    private static final List<Desk> desks = new ArrayList<>();
    private static final Map<String, Desk> owner = new HashMap<>(); // of each run that has not finished

    private static void begin(int now, String key, String server, StringBuilder lines) {
        Desk desk = desks.get(Integer.parseInt(server));
        Reply r = desk.begin(now, key);
        if (r.word().equals("run")) owner.put(key + " " + r.value(), desk);
        lines.append(server).append(' ').append(r.word()).append(r.word().equals("wait") ? "" : " " + r.value()).append('\n');
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Store<Desk.Value> store = new Store<>();
        for (int i = 0; i <= Integer.parseInt(s[0]); i++) desks.add(new Desk(store, Integer.parseInt(s[1])));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            StringBuilder second = new StringBuilder();
            if (w[0].equals("race") || w[0].equals("late")) store.meanwhile = () -> begin(now, w[2], w[w.length - 1], second);
            if (w[0].equals("begin") || w[0].equals("race")) {
                begin(now, w[2], w[3], out);
            } else {
                Desk desk = owner.remove(w[2] + " " + w[3]);
                if (desk == null) {
                    store.meanwhile = null;
                    continue;
                }
                boolean kept = desk.finish(w[2], Integer.parseInt(w[3]), w[4].equals("fail") ? null : w[4]);
                out.append(kept ? "kept\n" : "too late\n");
            }
            store.otherServer();
            out.append(second);
        }
        System.out.print(out);
    }
}
