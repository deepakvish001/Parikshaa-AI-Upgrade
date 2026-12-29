import java.io.*;
import java.util.*;

interface Plugin {
    String name();

    int change(int amount);

    void told(int paid);
}

class NoPlugin implements Plugin {
    public String name() { return ""; } // TODO

    public int change(int amount) { return 0; }

    public void told(int paid) {}
}

class Slot {
    Plugin put(Plugin plugin) { return new NoPlugin(); }

    Plugin take() { return new NoPlugin(); }

    Plugin current() { return new NoPlugin(); }
}

class Till {
    Till(Slot slot) {}

    int sell(int amount) { return 0; }

    int takings() { return 0; }
}

// ---- The program around your classes. ----
class Off implements Plugin {
    private final String name;
    protected int n;

    Off(String name, int n) {
        this.name = name;
        this.n = n;
    }

    public String name() { return name; }

    public int change(int amount) { return Math.max(0, amount - n); }

    public void told(int paid) { Main.say(name + " " + paid); }
}

class Half extends Off {
    private final Slot slot;

    Half(String name, int n, Slot slot) {
        super(name, n);
        this.slot = slot;
    }

    public int change(int amount) {
        if (--n == 0) slot.take();
        return amount / 2;
    }
}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void say(Object x) { out.append(x).append('\n'); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Slot slot = new Slot();
        List<Till> tills = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "till" -> tills.add(new Till(slot));
                case "off" -> say(slot.put(new Off(in.next(), in.nextInt())).name());
                case "half" -> say(slot.put(new Half(in.next(), in.nextInt(), slot)).name());
                case "clear" -> say(slot.put(null).name());
                case "take" -> say(slot.take().name());
                case "who" -> say(slot.current().name());
                case "sell" -> say(tills.get(in.nextInt() - 1).sell(in.nextInt()));
                default -> say(tills.get(in.nextInt() - 1).takings());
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
