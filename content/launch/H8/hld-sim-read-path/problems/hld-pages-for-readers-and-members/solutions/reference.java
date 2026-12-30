import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the site must carry. Every name is the one in the statement, but public is a word of the language: public_. */
class Need {
    long public_, members, ram_mb, worker_mb, hit_ms, miss_ms, member_ms, member_queries, db_limit, member_limit_ms, server_price, budget;
    long[][] hits; // rows of mb, percent
}

class Design {
    final long servers, workers;

    Design(long servers, long workers) {
        this.servers = servers;
        this.workers = workers;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        Frac mostBusy = new Frac(1).minus(new Frac(need.member_ms, need.member_limit_ms));
        if (!mostBusy.atMost(new Frac(70, 100))) mostBusy = new Frac(70, 100);
        if (mostBusy.atMost(0)) return null;
        Design best = null;
        for (long workers = 1; workers <= Math.min(64, need.ram_mb / need.worker_mb); workers++) {
            Result one = Simulator.simulate(need, new Design(1, workers));
            if (!one.queries.atMost(need.db_limit)) continue;
            long servers = one.busy.over(mostBusy).up();
            if (best == null || servers < best.servers) best = new Design(servers, workers);
        }
        return best == null || best.servers > 200 || best.servers * need.server_price > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long usedMb;
    Frac busy, queries;
    Frac memberMs; // null when members wait for ever
    long cost;
}

class Simulator {
    /** One second of the site at its peak. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        m.usedMb = design.workers * need.worker_mb;
        long free = Math.max(0, need.ram_mb - m.usedMb);
        long percent = 0;
        for (long[] row : need.hits) if (row[0] <= free) percent = Math.max(percent, row[1]);
        Frac hits = new Frac(need.public_ * percent, 100);
        Frac misses = new Frac(need.public_).minus(hits);
        Frac workMs = hits.times(need.hit_ms).plus(misses.times(need.miss_ms)).plus(need.members * need.member_ms);
        m.busy = workMs.over(design.servers * design.workers * 1000);
        if (m.busy.below(1)) m.memberMs = new Frac(need.member_ms).over(new Frac(1).minus(m.busy));
        m.queries = misses.plus(need.members * need.member_queries);
        m.cost = design.servers * need.server_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.servers < 1 || d.servers > 200 || d.workers < 1 || d.workers > 64) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("memory", m.usedMb <= need.ram_mb);
        out.put("workers", m.busy.atMost(new Frac(70, 100)));
        out.put("database", m.queries.atMost(need.db_limit));
        out.put("member_time", m.memberMs != null && m.memberMs.atMost(need.member_limit_ms));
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
        n.public_ = j.num("public");
        n.members = j.num("members");
        n.ram_mb = j.num("ram_mb");
        n.worker_mb = j.num("worker_mb");
        n.hit_ms = j.num("hit_ms");
        n.miss_ms = j.num("miss_ms");
        n.member_ms = j.num("member_ms");
        n.member_queries = j.num("member_queries");
        n.db_limit = j.num("db_limit");
        n.member_limit_ms = j.num("member_limit_ms");
        n.server_price = j.num("server_price");
        n.budget = j.num("budget");
        n.hits = j.list("hits").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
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
            System.out.println("{\"servers\": " + d.servers + ", \"workers\": " + d.workers + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
