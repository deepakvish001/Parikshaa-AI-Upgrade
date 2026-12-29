import java.io.*;
import java.util.*;

class Kit {
    static final List<String> FIELDS = List.of("plates", "spoons", "cups", "bowls");
    private final int[] counts;

    Kit(int plates, int spoons, int cups, int bowls) { counts = new int[] {plates, spoons, cups, bowls}; }

    int get(String field) { return counts[FIELDS.indexOf(field)]; }

    void set(String field, int n) { counts[FIELDS.indexOf(field)] = n; }

    int total() { return Arrays.stream(counts).sum(); }

    Kit copy() { return new Kit(counts[0], counts[1], counts[2], counts[3]); }
}

interface Rule {
    boolean accepts(Kit kit);

    void lift(Kit kit);
}

class AtLeast implements Rule {
    private final String field;
    private final int n;

    AtLeast(String field, int n) {
        this.field = field;
        this.n = n;
    }

    public boolean accepts(Kit kit) { return kit.get(field) >= n; }

    public void lift(Kit kit) { if (!accepts(kit)) kit.set(field, n); }
}

class AtMost implements Rule {
    private final String field;
    private final int n;

    AtMost(String field, int n) {
        this.field = field;
        this.n = n;
    }

    public boolean accepts(Kit kit) { return kit.get(field) <= n; }

    public void lift(Kit kit) {}
}

class Every implements Rule {
    private final List<Rule> rules;

    Every(List<Rule> rules) { this.rules = List.copyOf(rules); }

    public boolean accepts(Kit kit) { return rules.stream().allMatch(rule -> rule.accepts(kit)); }

    public void lift(Kit kit) { for (Rule rule : rules) rule.lift(kit); }
}

class When implements Rule {
    private final String field;
    private final int n;
    private final Rule rule;

    When(String field, int n, Rule rule) {
        this.field = field;
        this.n = n;
        this.rule = rule;
    }

    private boolean countsFor(Kit kit) { return kit.get(field) >= n; }

    public boolean accepts(Kit kit) { return !countsFor(kit) || rule.accepts(kit); }

    public void lift(Kit kit) { if (countsFor(kit)) rule.lift(kit); }
}

class KitDesk {
    private final Rule rule;

    KitDesk(Rule rule) { this.rule = rule; }

    boolean check(Kit kit) { return rule.accepts(kit); }

    List<Kit> filter(List<Kit> kits) {
        List<Kit> got = new ArrayList<>();
        for (Kit kit : kits) if (rule.accepts(kit)) got.add(kit);
        return got;
    }

    Kit build() {
        Kit kit = new Kit(0, 0, 0, 0);
        for (int before = -1; kit.total() != before; ) {
            before = kit.total();
            rule.lift(kit);
        }
        return rule.accepts(kit) ? kit : null;
    }
}

// ---- The program around your classes. ----
class NoFewer implements Rule {
    private final String a, b;

    NoFewer(String a, String b) {
        this.a = a;
        this.b = b;
    }

    public boolean accepts(Kit kit) { return kit.get(a) >= kit.get(b); }

    public void lift(Kit kit) { kit.set(a, Math.max(kit.get(a), kit.get(b))); }
}

public class Main {
    static String show(Kit kit) {
        if (kit == null) return "none";
        String text = kit.get("plates") + " " + kit.get("spoons") + " " + kit.get("cups") + " " + kit.get("bowls");
        kit.set("plates", kit.get("plates") + 1);
        return text;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Rule> rules = new HashMap<>();
        Map<String, KitDesk> desks = new HashMap<>();
        Map<String, Kit> shelf = new LinkedHashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String word = in.next(), name = in.next();
            Rule made = null;
            switch (word) {
                case "atleast" -> made = new AtLeast(in.next(), in.nextInt());
                case "atmost" -> made = new AtMost(in.next(), in.nextInt());
                case "every" -> {
                    List<Rule> parts = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) parts.add(rules.get(in.next()));
                    made = new Every(parts);
                }
                case "when" -> made = new When(in.next(), in.nextInt(), rules.get(in.next()));
                case "nofewer" -> made = new NoFewer(in.next(), in.next());
                case "kit" -> shelf.put(name, new Kit(in.nextInt(), in.nextInt(), in.nextInt(), in.nextInt()));
                case "check" -> out.append(desks.get(name).check(shelf.get(in.next())) ? "yes\n" : "no\n");
                case "filter" -> {
                    StringJoiner names = new StringJoiner(" ").setEmptyValue("-");
                    for (Kit kit : desks.get(name).filter(new ArrayList<>(shelf.values())))
                        shelf.forEach((key, own) -> { if (own == kit) names.add(key); });
                    out.append(names).append('\n');
                }
                case "build" -> out.append(show(desks.get(name).build())).append('\n');
                default -> {
                    Kit kit = shelf.get(in.next()).copy();
                    rules.get(name).lift(kit);
                    out.append(show(kit)).append('\n');
                }
            }
            if (made != null) {
                rules.put(name, made);
                desks.put(name, new KitDesk(made));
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
