import java.io.*;
import java.util.*;

interface TaxRule {
    String name();

    boolean applies(String kind, long amount);

    long tax(String kind, long amount);

    boolean stops();
}

class PercentTax implements TaxRule {
    private final String name, kind;
    private final long percent;

    PercentTax(String name, String kind, long percent) {
        this.name = name;
        this.kind = kind;
        this.percent = percent;
    }

    public String name() { return name; }

    public boolean applies(String kind, long amount) { return kind.equals(this.kind); }

    public long tax(String kind, long amount) { return amount * percent / 100; }

    public boolean stops() { return false; }
}

class FreeBelow implements TaxRule {
    private final String name;
    private final long limit;

    FreeBelow(String name, long limit) {
        this.name = name;
        this.limit = limit;
    }

    public String name() { return name; }

    public boolean applies(String kind, long amount) { return amount < limit; }

    public long tax(String kind, long amount) { return 0; }

    public boolean stops() { return true; }
}

class TaxEngine {
    private final List<TaxRule> rules = new ArrayList<>();

    boolean addRule(TaxRule rule) { return insert(rules.size(), rule); }

    boolean addRuleBefore(TaxRule rule, String name) { return insert(place(name), rule); }

    long taxOn(String kind, long amount) {
        long sum = 0;
        for (TaxRule rule : counted(kind, amount)) sum += rule.tax(kind, amount);
        return sum;
    }

    List<String> trail(String kind, long amount) {
        List<String> names = new ArrayList<>();
        for (TaxRule rule : counted(kind, amount)) names.add(rule.name());
        return names;
    }

    private List<TaxRule> counted(String kind, long amount) {
        List<TaxRule> counted = new ArrayList<>();
        for (TaxRule rule : rules) {
            if (!rule.applies(kind, amount)) continue;
            counted.add(rule);
            if (rule.stops()) break;
        }
        return counted;
    }

    private int place(String name) {
        for (int i = 0; i < rules.size(); i++) if (rules.get(i).name().equals(name)) return i;
        return -1;
    }

    private boolean insert(int place, TaxRule rule) {
        if (place < 0 || place(rule.name()) >= 0) return false;
        rules.add(place, rule);
        return true;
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
