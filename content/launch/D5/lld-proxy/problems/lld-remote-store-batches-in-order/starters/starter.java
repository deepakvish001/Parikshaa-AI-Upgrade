import java.io.*;
import java.util.*;

class Op {
    final String kind, key, value;

    Op(String kind, String key, String value) {
        this.kind = kind;
        this.key = key;
        this.value = value;
    }
}

interface Remote {
    List<String> send(List<Op> ops);
}

interface Later {
    boolean ready();
    String value();
}

interface Store {
    void put(String key, String value);
    Later get(String key);
    void flush();
    int waiting();
}

class WaitingReply implements Later {
    public boolean ready() { return false; } // TODO

    public String value() { return ""; }
}

class BatchedStore implements Store {
    BatchedStore(Remote remote, int maxBatch) {}

    public void put(String key, String value) {}

    public Later get(String key) { return new WaitingReply(); }

    public void flush() {}

    public int waiting() { return 0; }
}

// ---- The program around your classes. ----
class FarStore implements Remote {
    private final Map<String, String> data = new HashMap<>();
    final List<List<Op>> trips = new ArrayList<>();

    public List<String> send(List<Op> ops) {
        trips.add(ops);
        List<String> replies = new ArrayList<>();
        for (Op op : ops) {
            if (op.kind.equals("put")) {
                data.put(op.key, op.value);
                replies.add("ok");
            } else {
                replies.add(data.getOrDefault(op.key, "none"));
            }
        }
        return replies;
    }
}

public class Main {
    static String word(List<Op> ops) {
        List<String> words = new ArrayList<>();
        for (Op op : ops) words.add(op.kind.equals("put") ? "put:" + op.key + "=" + op.value : "get:" + op.key);
        return String.join(",", words);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        FarStore far = new FarStore();
        Map<String, Store> stores = new HashMap<>();
        List<Later> laters = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "store" -> stores.put(in.next(), new BatchedStore(far, in.nextInt()));
                case "put" -> stores.get(in.next()).put(in.next(), in.next());
                case "get" -> laters.add(stores.get(in.next()).get(in.next()));
                case "flush" -> stores.get(in.next()).flush();
                case "waiting" -> out.append(stores.get(in.next()).waiting()).append('\n');
                case "ready" -> out.append(laters.get(in.nextInt() - 1).ready() ? "yes" : "no").append('\n');
                case "value" -> out.append(laters.get(in.nextInt() - 1).value()).append('\n');
                default -> {
                    List<String> words = new ArrayList<>();
                    for (List<Op> ops : far.trips) words.add(word(ops));
                    out.append(words.isEmpty() ? "-" : String.join(" ", words)).append('\n');
                    far.trips.clear();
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
