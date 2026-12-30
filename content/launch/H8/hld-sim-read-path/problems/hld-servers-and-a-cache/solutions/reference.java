import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the catalogue must carry. Every name is the one in the statement. */
class Need {
    long titles_per_gb, hit_ms, miss_ms, db_limit, server_price, gb_price, budget;
    long[][] shelves; // rows of titles, reads
}

class Design {
    final long servers, cacheGb;

    Design(long servers, long cacheGb) {
        this.servers = servers;
        this.cacheGb = cacheGb;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        long cheapest = Long.MAX_VALUE;
        for (int gb = 0; gb <= 256; gb++) {
            Result m = Simulator.simulate(need, new Design(1, gb));
            if (!m.misses.atMost(need.db_limit)) continue;
            long servers = m.workMs.over(2800).up(); // 70% of 4000 ms
            long cost = servers * need.server_price + gb * need.gb_price;
            if (servers <= 200 && cost < cheapest) {
                cheapest = cost;
                best = new Design(servers, gb);
            }
        }
        return cheapest > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac hits, misses, workMs, busy;
    long cost;
}

class Simulator {
    /** One second of the catalogue at its peak. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        long room = design.cacheGb * need.titles_per_gb; // titles that still fit in the cache
        long readsAll = 0;
        Result m = new Result();
        m.hits = new Frac(0);
        for (long[] shelf : need.shelves) {
            long titles = shelf[0], reads = shelf[1], cached = Math.min(room, titles);
            m.hits = m.hits.plus(new Frac(reads * cached, titles));
            room -= cached;
            readsAll += reads;
        }
        m.misses = new Frac(readsAll).minus(m.hits);
        m.workMs = m.hits.times(need.hit_ms).plus(m.misses.times(need.miss_ms));
        m.busy = m.workMs.over(design.servers * 4000);
        m.cost = design.servers * need.server_price + design.cacheGb * need.gb_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.servers < 1 || d.servers > 200 || d.cacheGb < 0 || d.cacheGb > 256) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("servers", m.busy.atMost(new Frac(70, 100)));
        out.put("database", m.misses.atMost(need.db_limit));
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
    static Need read(Json j) {
        Need n = new Need();
        n.titles_per_gb = j.num("titles_per_gb");
        n.hit_ms = j.num("hit_ms");
        n.miss_ms = j.num("miss_ms");
        n.db_limit = j.num("db_limit");
        n.server_price = j.num("server_price");
        n.gb_price = j.num("gb_price");
        n.budget = j.num("budget");
        n.shelves = j.list("shelves").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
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
            System.out.println("{\"servers\": " + d.servers + ", \"cache_gb\": " + d.cacheGb + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
