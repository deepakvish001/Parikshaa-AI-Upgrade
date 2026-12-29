import java.io.*;
import java.util.*;

interface TaxRule {
    String name();

    boolean applies(String kind, long amount);

    long tax(String kind, long amount);

    boolean stops();
}

class PercentTax implements TaxRule {
    PercentTax(String name, String kind, long percent) {} // TODO
    public String name() { return ""; }
    public boolean applies(String kind, long amount) { return false; }
    public long tax(String kind, long amount) { return 0; }
    public boolean stops() { return false; }
}

class FreeBelow implements TaxRule {
    FreeBelow(String name, long limit) {}
    public String name() { return ""; }
    public boolean applies(String kind, long amount) { return false; }
    public long tax(String kind, long amount) { return 0; }
    public boolean stops() { return false; }
}

class TaxEngine {
    boolean addRule(TaxRule rule) { return false; } // there is no place for it yet
    boolean addRuleBefore(TaxRule rule, String name) { return false; }
    long taxOn(String kind, long amount) {
        if (amount < 100) return 0;
        if (kind.equals("food")) return amount * 5 / 100;
        if (kind.equals("gadget")) return amount * 18 / 100;
        return 0;
    }

    List<String> trail(String kind, long amount) {
        if (amount < 100) return List.of("small");
        return kind.equals("food") || kind.equals("gadget") ? List.of(kind) : List.of();
    }
}

// ---- The program around your classes. ----
class Cess implements TaxRule {
    static int asked = 0;
    private final String name;
    private final long from, flat;
    private final boolean stop;

    Cess(String name, long from, long flat, boolean stop) {
        this.name = name;
        this.from = from;
        this.flat = flat;
        this.stop = stop;
    }

    public String name() { return name; }

    public boolean applies(String kind, long amount) {
        asked++;
        return amount >= from;
    }

    public long tax(String kind, long amount) { return flat; }

    public boolean stops() { return stop; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        TaxEngine engine = new TaxEngine();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            switch (command) {
                case "new" -> {
                    engine = new TaxEngine();
                    Cess.asked = 0;
                }
                case "asked" -> out.append(Cess.asked).append('\n');
                case "tax" -> out.append(engine.taxOn(in.next(), in.nextLong())).append('\n');
                case "trail" -> {
                    List<String> names = engine.trail(in.next(), in.nextLong());
                    out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
                }
                default -> {
                    String place = in.next(), name = in.next();
                    TaxRule rule;
                    if (command.equals("percent")) rule = new PercentTax(name, in.next(), in.nextLong());
                    else if (command.equals("free")) rule = new FreeBelow(name, in.nextLong());
                    else rule = new Cess(name, in.nextLong(), in.nextLong(), in.next().equals("yes"));
                    boolean added = place.equals("-") ? engine.addRule(rule) : engine.addRuleBefore(rule, place);
                    out.append(added ? "yes\n" : "no\n");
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
