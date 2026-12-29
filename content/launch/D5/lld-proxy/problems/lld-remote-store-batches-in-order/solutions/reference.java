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
    private final Store store;
    private String reply = null;

    WaitingReply(Store store) { this.store = store; }

    void fill(String reply) { this.reply = reply; }

    public boolean ready() { return reply != null; }

    public String value() {
        if (reply == null) store.flush();
        return reply;
    }
}

class BatchedStore implements Store {
    private final Remote remote;
    private final int maxBatch;
    private List<Op> ops = new ArrayList<>();
    private List<WaitingReply> replies = new ArrayList<>(); // for each op, or null
    private final Map<String, WaitingReply> shared = new HashMap<>();

    BatchedStore(Remote remote, int maxBatch) {
        this.remote = remote;
        this.maxBatch = maxBatch;
    }

    public void put(String key, String value) {
        shared.remove(key);
        add(new Op("put", key, value), null);
    }

    public Later get(String key) {
        if (shared.containsKey(key)) return shared.get(key);
        WaitingReply reply = new WaitingReply(this);
        shared.put(key, reply);
        add(new Op("get", key, ""), reply);
        return reply;
    }

    private void add(Op op, WaitingReply reply) {
        ops.add(op);
        replies.add(reply);
        if (ops.size() == maxBatch) flush();
    }

    public void flush() {
        if (ops.isEmpty()) return;
        List<Op> sent = ops;
        List<WaitingReply> waiting = replies;
        ops = new ArrayList<>();
        replies = new ArrayList<>();
        shared.clear();
        List<String> texts = remote.send(sent);
        for (int i = 0; i < waiting.size(); i++) {
            if (waiting.get(i) != null) waiting.get(i).fill(texts.get(i));
        }
    }

    public int waiting() { return ops.size(); }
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
