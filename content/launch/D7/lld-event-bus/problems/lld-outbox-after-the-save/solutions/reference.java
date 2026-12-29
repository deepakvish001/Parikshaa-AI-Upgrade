import java.io.*;
import java.util.*;

interface Sender {
    boolean send(int id, String text);
}

interface Listener {
    void on(String text);
}

class Change {
    final Map<String, Integer> values = new HashMap<>();
    final List<String> texts = new ArrayList<>();
}

class Store {
    private final Sender sender;
    private final Map<String, Integer> values = new HashMap<>();
    private final TreeMap<Integer, String> outbox = new TreeMap<>();
    private int lastId = 0;
    private Change change = null;

    Store(Sender sender) { this.sender = sender; }

    boolean begin() {
        if (change != null) return false;
        change = new Change();
        return true;
    }

    boolean set(String key, int value) {
        if (change == null) return false;
        change.values.put(key, value);
        return true;
    }

    boolean note(String text) {
        if (change == null) return false;
        change.texts.add(text);
        return true;
    }

    boolean save() {
        if (change == null) return false;
        values.putAll(change.values);
        for (String text : change.texts) outbox.put(++lastId, text);
        change = null;
        return true;
    }

    boolean cancel() {
        if (change == null) return false;
        change = null;
        return true;
    }

    int get(String key) { return values.getOrDefault(key, 0); }

    int deliver() {
        int left = 0;
        while (!outbox.isEmpty() && sender.send(outbox.firstKey(), outbox.firstEntry().getValue())) {
            outbox.pollFirstEntry();
            left++;
        }
        return left;
    }

    List<Integer> waiting() { return new ArrayList<>(outbox.keySet()); }
}

class Inbox {
    private final Listener listener;
    private final Set<Integer> seen = new HashSet<>();

    Inbox(Listener listener) { this.listener = listener; }

    boolean receive(int id, String text) {
        if (!seen.add(id)) return false;
        listener.on(text);
        return true;
    }
}

// ---- The program around your classes. ----
class Line implements Sender {
    private final Inbox inbox;
    String kind = "up";
    int left = 0;

    Line(Inbox inbox) { this.inbox = inbox; }

    public boolean send(int id, String text) {
        Main.say("try " + id + " " + text);
        boolean good = kind.equals("up") || left > 0;
        left--;
        if (good || kind.equals("lost")) inbox.receive(id, text);
        return good;
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void say(Object x) { out.append(x).append('\n'); }

    static void told(boolean done) { say(done ? "ok" : "no"); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Inbox[] inboxes = new Inbox[2];
        Line[] lines = new Line[2];
        Store[] stores = new Store[2];
        for (int i = 0; i < 2; i++) {
            inboxes[i] = new Inbox(text -> say("got " + text));
            lines[i] = new Line(inboxes[i]);
            stores[i] = new Store(lines[i]);
        }
        int s = 0;
        for (int q = in.nextInt(); q > 0; q--) {
            Store store = stores[s];
            switch (in.next()) {
                case "use" -> s = in.nextInt() - 1;
                case "line" -> {
                    lines[s].kind = in.next();
                    lines[s].left = in.nextInt();
                }
                case "begin" -> told(store.begin());
                case "save" -> told(store.save());
                case "cancel" -> told(store.cancel());
                case "set" -> told(store.set(in.next(), in.nextInt()));
                case "note" -> told(store.note(in.next()));
                case "get" -> say(store.get(in.next()));
                case "deliver" -> say(store.deliver());
                case "direct" -> say(inboxes[s].receive(in.nextInt(), in.next()) ? "new" : "seen");
                default -> {
                    StringJoiner line = new StringJoiner(" ").setEmptyValue("-");
                    for (int id : store.waiting()) line.add("" + id);
                    say(line);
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
