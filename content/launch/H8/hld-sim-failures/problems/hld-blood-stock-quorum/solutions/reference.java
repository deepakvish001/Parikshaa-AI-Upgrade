import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the ledger must carry. Every name is the one in the statement. */
class Need {
    long reads, writes, copy_rps, limit_ms, budget;
    long[] price, ms; // of the sites a, b, c, d, e, f, in this order
    int[][] failures; // each row: the sites that go down together, 0 for a to 5 for f
}

class Design {
    final long[] copies; // in the sites a, b, c, d, e, f, in this order
    final long write, read;

    Design(long[] copies, long write, long read) {
        this.copies = copies;
        this.write = write;
        this.read = read;
    }
}

class Planner {
    /** The copies and the two quorums, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        long lowest = need.budget + 1;
        for (int code = 1; code < 729; code++) { // 3 choices in each of 6 sites
            long[] copies = new long[6];
            long all = 0, cost = 0;
            for (int site = 0, rest = code; site < 6; site++, rest /= 3) {
                copies[site] = rest % 3;
                all += copies[site];
                cost += copies[site] * need.price[site];
            }
            if (cost >= lowest) continue;
            long fewest = Simulator.fewest(need, copies);
            long[] waits = Simulator.waits(need, copies);
            for (long write = all / 2 + 1; write <= fewest; write++) {
                long read = all + 1 - write;
                boolean light = need.reads * read <= (need.copy_rps - need.writes) * all;
                if (read <= fewest && light && waits[(int) write - 1] <= need.limit_ms) {
                    lowest = cost;
                    best = new Design(copies, write, read);
                    break;
                }
            }
        }
        return best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long copies, fewest, cost;
    Frac load; // null without copies
    Long writeMs; // null when the write waits for a copy that does not exist
}

class Simulator {
    /** The answer times of all copies, rising. */
    static long[] waits(Need need, long[] copies) {
        List<Long> out = new ArrayList<>();
        for (int site = 0; site < 6; site++) out.addAll(Collections.nCopies((int) copies[site], need.ms[site]));
        return out.stream().sorted().mapToLong(x -> x).toArray();
    }

    /** The copies alive in the worst failure. */
    static long fewest(Need need, long[] copies) {
        long all = Arrays.stream(copies).sum(), fewest = all;
        for (int[] down : need.failures) fewest = Math.min(fewest, all - Arrays.stream(down).mapToLong(site -> copies[site]).sum());
        return fewest;
    }

    /** The ledger with this design: copies left in the worst failure, load of a copy, wait of a write, price. */
    static Result simulate(Need need, Design design) {
        long[] waits = waits(need, design.copies);
        Result m = new Result();
        m.copies = waits.length;
        m.fewest = fewest(need, design.copies);
        if (m.copies > 0) m.load = new Frac(need.reads * design.read, m.copies).plus(need.writes);
        if (design.write <= m.copies) m.writeMs = waits[(int) design.write - 1];
        for (int site = 0; site < 6; site++) m.cost += design.copies[site] * need.price[site];
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        boolean sites = d.copies.length == 6 && Arrays.stream(d.copies).allMatch(n -> 0 <= n && n <= 2);
        if (!sites || d.write < 1 || d.write > 12 || d.read < 1 || d.read > 12) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("fresh", d.write + d.read > m.copies && 2 * d.write > m.copies);
        out.put("live", m.fewest >= d.write && m.fewest >= d.read);
        out.put("load", m.load != null && m.load.atMost(need.copy_rps));
        out.put("write_ms", m.writeMs != null && m.writeMs <= need.limit_ms);
        out.put("cost", m.cost <= need.budget);
        return out;
    }
}

// An exact fraction: new Frac(1, 3).plus(x).atMost(y). Nothing is rounded.
class Frac implements Comparable<Frac> {
    final BigInteger top, bottom;

    Frac(long top, long bottom) { this(BigInteger.valueOf(top), BigInteger.valueOf(bottom)); }
    Frac(long whole) { this(whole, 1); }
    private Frac(BigInteger top, BigInteger bottom) {
        BigInteger g = top.gcd(bottom);
        if (bottom.signum() < 0) g = g.negate();
        this.top = top.divide(g);
        this.bottom = bottom.divide(g);
    }

    Frac plus(Frac o) { return new Frac(top.multiply(o.bottom).add(o.top.multiply(bottom)), bottom.multiply(o.bottom)); }
    Frac minus(Frac o) { return new Frac(top.multiply(o.bottom).subtract(o.top.multiply(bottom)), bottom.multiply(o.bottom)); }
    Frac times(Frac o) { return new Frac(top.multiply(o.top), bottom.multiply(o.bottom)); }
    Frac over(Frac o) { return new Frac(top.multiply(o.bottom), bottom.multiply(o.top)); }
    Frac plus(long n) { return plus(new Frac(n)); }
    Frac minus(long n) { return minus(new Frac(n)); }
    Frac times(long n) { return times(new Frac(n)); }
    Frac over(long n) { return over(new Frac(n)); }
    public int compareTo(Frac o) { return top.multiply(o.bottom).compareTo(o.top.multiply(bottom)); }
    boolean atMost(Frac o) { return compareTo(o) <= 0; }
    boolean atMost(long n) { return atMost(new Frac(n)); }
    boolean below(long n) { return compareTo(new Frac(n)) < 0; }
    /** The next whole number up, or this one. */
    long up() { return top.negate().divide(bottom).negate().longValue() + (top.signum() > 0 && top.mod(bottom).signum() != 0 ? 1 : 0); }
}

// One line of JSON: need.num("reads"), need.text("name"), need.list("pages"), and page.at(0).num() inside a list.
class Json {
    private final Object value;

    private Json(Object value) { this.value = value; }

    static Json read(String line) { return new Json(new Reader(line).value()); }

    boolean isNull() { return value == null; }
    boolean isText() { return value instanceof String; }
    long num() { return (Long) value; }
    String text() { return (String) value; }
    boolean yes() { return (Boolean) value; }
    @SuppressWarnings("unchecked")
    List<Json> list() { return (List<Json>) value; }
    @SuppressWarnings("unchecked")
    Map<String, Json> map() { return (Map<String, Json>) value; }
    Json at(int i) { return list().get(i); }
    boolean has(String name) { return map().containsKey(name); }
    Json get(String name) { return map().get(name); }
    long num(String name) { return get(name).num(); }
    String text(String name) { return get(name).text(); }
    List<Json> list(String name) { return get(name).list(); }

    private static class Reader {
        private final String s;
        private int i = 0;

        Reader(String s) { this.s = s; }

        private boolean skip(char c) {
            while (i < s.length() && s.charAt(i) == ' ') i++;
            if (i < s.length() && s.charAt(i) == c) { i++; return true; }
            return false;
        }

        private String word() {
            StringBuilder out = new StringBuilder();
            while (s.charAt(i) != '"') {
                char c = s.charAt(i++);
                if (c == '\\') {
                    c = s.charAt(i++);
                    if (c == 'n') c = '\n';
                    if (c == 'u') { c = (char) Integer.parseInt(s.substring(i, i + 4), 16); i += 4; }
                }
                out.append(c);
            }
            i++;
            return out.toString();
        }

        Object value() {
            if (skip('{')) {
                Map<String, Json> map = new LinkedHashMap<>();
                while (!skip('}')) {
                    skip(',');
                    skip('"');
                    String name = word();
                    skip(':');
                    map.put(name, new Json(value()));
                }
                return map;
            }
            if (skip('[')) {
                List<Json> list = new ArrayList<>();
                while (!skip(']')) {
                    skip(',');
                    list.add(new Json(value()));
                }
                return list;
            }
            if (skip('"')) return word();
            int from = i;
            while (i < s.length() && ",]} ".indexOf(s.charAt(i)) < 0) i++;
            String t = s.substring(from, i);
            return t.equals("null") ? null : t.equals("true") || t.equals("false") ? (Object) t.equals("true") : (Object) Long.parseLong(t);
        }
    }
}

public class Main {
    static final String[] SITES = {"a", "b", "c", "d", "e", "f"};

    static Need read(Json j) {
        Need n = new Need();
        n.reads = j.num("reads");
        n.writes = j.num("writes");
        n.copy_rps = j.num("copy_rps");
        n.limit_ms = j.num("limit_ms");
        n.budget = j.num("budget");
        n.price = Arrays.stream(SITES).mapToLong(s -> j.get("price").num(s)).toArray();
        n.ms = Arrays.stream(SITES).mapToLong(s -> j.get("ms").num(s)).toArray();
        n.failures = j.list("failures").stream().map(f -> f.list().stream().mapToInt(s -> s.text().charAt(0) - 'a').toArray()).toArray(int[][]::new);
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            Design d = Planner.plan(need);
            if (d == null) {
                System.out.println("null\nno design");
                continue;
            }
            StringBuilder sites = new StringBuilder("{");
            for (int i = 0; i < 6; i++) sites.append("\"" + SITES[i] + "\": " + d.copies[i] + ", ");
            System.out.println(sites + "\"write\": " + d.write + ", \"read\": " + d.read + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
