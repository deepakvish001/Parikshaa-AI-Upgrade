import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the exchange must carry. Every name is the one in the statement. */
class Need {
    long pages, searches, writes, search_units, write_units, db_ms, limit_ms, apply_ms, lag_limit_ms, gb_price, budget;
    long[][] machines; // rows of units, price
    long[][] hits; // rows of gb, percent
}

class Design {
    final int size;
    final long replicas, cacheGb;

    Design(int size, long replicas, long cacheGb) {
        this.size = size;
        this.replicas = replicas;
        this.cacheGb = cacheGb;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        long price = Long.MAX_VALUE;
        for (int size = 0; size < need.machines.length; size++) {
            for (long[] row : need.hits) {
                for (int replicas = 0; replicas <= 20; replicas++) {
                    Design design = new Design(size, replicas, row[0]);
                    Map<String, Boolean> held = Simulator.report(need, design);
                    if (held.get("database") && held.get("read_time") && held.get("lag")) {
                        long cost = Simulator.simulate(need, design).cost;
                        if (cost < price) {
                            price = cost;
                            best = design;
                        }
                        break;
                    }
                }
            }
        }
        return price > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac busy;
    Frac readMs; // null when the copies cannot keep up
    Frac lagMs; // null when the writes alone are too many
    long cost;
}

class Simulator {
    /** What the database does at the peak with this design. The numbers are exact fractions. */
    static Result simulate(Need need, Design d) {
        long units = need.machines[d.size][0], price = need.machines[d.size][1];
        long copies = 1 + d.replicas, hit = 0;
        for (long[] row : need.hits) if (row[0] <= d.cacheGb) hit = Math.max(hit, row[1]);
        Frac fromDb = new Frac(need.pages * (100 - hit), 100); // pages the cache does not answer
        long writes = need.writes * need.write_units;
        Result m = new Result();
        m.busy = fromDb.plus(need.searches * need.search_units).over(copies).plus(writes).over(units);
        if (m.busy.below(1)) {
            Frac slow = new Frac(need.db_ms).over(new Frac(1).minus(m.busy));
            m.readMs = fromDb.plus(need.searches).times(slow).over(need.pages + need.searches).plus(1);
        }
        if (copies == 1) m.lagMs = new Frac(0);
        else if (writes < units) m.lagMs = new Frac(need.apply_ms * units, units - writes);
        m.cost = copies * price + d.cacheGb * need.gb_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.size < 0 || d.size >= need.machines.length || d.replicas < 0 || d.replicas > 20 || d.cacheGb < 0 || d.cacheGb > 512) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("database", m.busy.atMost(new Frac(75, 100)));
        out.put("read_time", m.readMs != null && m.readMs.atMost(need.limit_ms));
        out.put("lag", m.lagMs != null && m.lagMs.atMost(need.lag_limit_ms));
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
    static long[][] rows(Json list) {
        return list.list().stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
    }

    static Need read(Json j) {
        Need n = new Need();
        n.pages = j.num("pages");
        n.searches = j.num("searches");
        n.writes = j.num("writes");
        n.search_units = j.num("search_units");
        n.write_units = j.num("write_units");
        n.db_ms = j.num("db_ms");
        n.limit_ms = j.num("limit_ms");
        n.apply_ms = j.num("apply_ms");
        n.lag_limit_ms = j.num("lag_limit_ms");
        n.gb_price = j.num("gb_price");
        n.budget = j.num("budget");
        n.machines = rows(j.get("machines"));
        n.hits = rows(j.get("hits"));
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
            System.out.println("{\"size\": " + d.size + ", \"replicas\": " + d.replicas + ", \"cache_gb\": " + d.cacheGb + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
