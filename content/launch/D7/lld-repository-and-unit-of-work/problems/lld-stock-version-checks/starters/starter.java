import java.io.*;
import java.util.*;

class Snapshot {
    final String name;
    final int amount, version;

    Snapshot(String name, int amount, int version) {
        this.name = name;
        this.amount = amount;
        this.version = version;
    }
}

interface Store {
    boolean add(String name, int amount);
    Snapshot read(String name);
    boolean write(Snapshot snapshot, int amount);
}

interface Step {
    int next(int amount);
}

class StockStore implements Store {
    public boolean add(String name, int amount) { return false; } // TODO

    public Snapshot read(String name) { return null; }

    public boolean write(Snapshot snapshot, int amount) { return false; }
}

class StockEditor {
    StockEditor(Store store, int tries) {}

    String change(String name, Step step) { return ""; }
}

// ---- The program around your classes. ----
class BusyStore implements Store {
    private final Store inner;
    int reads = 0, writes = 0, busy = 0, left = 0;

    BusyStore(Store inner) { this.inner = inner; }

    public boolean add(String name, int amount) { return inner.add(name, amount); }

    public Snapshot read(String name) {
        reads++;
        return inner.read(name);
    }

    public boolean write(Snapshot snapshot, int amount) {
        writes++;
        if (busy > 0) {
            busy--;
            inner.write(inner.read(snapshot.name), left);
        }
        return inner.write(snapshot, amount);
    }
}

class Take implements Step {
    private final int count;

    Take(int count) { this.count = count; }

    public int next(int amount) { return amount >= count ? amount - count : -1; }
}

class Double2 implements Step {
    public int next(int amount) { return amount * 2 <= 1000000 ? amount * 2 : -1; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        StockStore store = new StockStore();
        BusyStore busy = new BusyStore(store);
        StockEditor editor = new StockEditor(busy, 3);
        Map<String, Snapshot> kept = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "add" -> out.append(store.add(in.next(), in.nextInt()) ? "added" : "exists");
                case "show", "open" -> {
                    String user = name.equals("open") ? in.next() : null;
                    Snapshot seen = store.read(in.next());
                    if (user != null) kept.put(user, seen);
                    out.append(seen == null ? "none" : seen.amount + " " + seen.version);
                }
                case "save" -> {
                    Snapshot seen = kept.get(in.next());
                    int amount = in.nextInt();
                    out.append(seen == null ? "nothing" : store.write(seen, amount) ? "saved" : "conflict");
                }
                case "busy" -> {
                    busy.busy = in.nextInt();
                    busy.left = in.nextInt();
                    continue;
                }
                case "tries" -> {
                    editor = new StockEditor(busy, in.nextInt());
                    continue;
                }
                case "take" -> out.append(editor.change(in.next(), new Take(in.nextInt())));
                case "double" -> out.append(editor.change(in.next(), new Double2()));
                default -> out.append(busy.reads).append(' ').append(busy.writes);
            }
            out.append('\n');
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
