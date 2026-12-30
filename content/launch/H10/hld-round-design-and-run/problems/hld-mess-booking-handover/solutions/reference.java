import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** The rush, the limits and the old design. Every name is the one in the statement. */
class Need {
    long views, bookings, server_rps, pages, fresh_s, read_ms, write_ms, core_conns, server_price, core_price, budget;
    Design design; // as handed over
}

class Design {
    final long servers, pool, cacheS, replicas, cores;

    Design(long servers, long pool, long cacheS, long replicas, long cores) {
        this.servers = servers;
        this.pool = pool;
        this.cacheS = cacheS;
        this.replicas = replicas;
        this.cores = cores;
    }
}

class Planner {
    /** a / b rounded up. */
    static long up(long a, long b) { return (a + b - 1) / b; }

    /** The whole new design, or null when no change of at most three numbers holds every need. */
    static Design mend(Need need) {
        Design old = need.design, best = null;
        long price = need.budget + 1;
        long bookingWork = need.bookings * need.write_ms;
        for (long servers = up((need.views + need.bookings) * 100, 75 * need.server_rps); servers <= 60; servers++) {
            for (long cache : new long[] {old.cacheS, need.fresh_s}) {
                // page reads a second, as the fraction reads / per
                boolean cached = cache > 0 && servers * need.pages < need.views * cache;
                long reads = cached ? servers * need.pages : need.views, per = cached ? cache : 1;
                for (long pool : new long[] {old.pool, up(bookingWork, 800 * servers)}) {
                    if (pool > 50 || bookingWork > 800 * servers * pool) continue;
                    for (long replicas = 0; replicas <= 8; replicas++) {
                        long share = per * Math.max(1, replicas);
                        long forWork = up(bookingWork * share + reads * need.read_ms, 700 * share);
                        long enough = Math.max(forWork, up(servers * pool, need.core_conns));
                        for (long cores : new long[] {old.cores, enough}) {
                            if (cores < enough || cores > 64) continue;
                            Design design = new Design(servers, pool, cache, replicas, cores);
                            long cost = servers * need.server_price + (1 + replicas) * cores * cores * need.core_price;
                            if (cost < price && Simulator.simulate(need, design).changes <= 3) {
                                price = cost;
                                best = design;
                            }
                        }
                    }
                }
            }
        }
        return best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac serverBusy, poolBusy, dbBusy;
    long open, allowed, cost, changes;
}

class Simulator {
    /** The minute in which booking opens. The numbers are exact fractions. */
    static Result simulate(Need need, Design d) {
        Frac reads = new Frac(need.views);
        if (d.cacheS > 0) {
            Frac refills = new Frac(d.servers * need.pages, d.cacheS);
            if (refills.atMost(reads)) reads = refills;
        }
        long bookingWork = need.bookings * need.write_ms;
        // the machines with the reads are the busiest: the replicas, or the primary when it is alone
        Frac work = reads.times(need.read_ms).over(Math.max(1, d.replicas)).plus(bookingWork);
        Design old = need.design;
        Result m = new Result();
        m.serverBusy = new Frac(need.views + need.bookings, d.servers * need.server_rps);
        m.open = d.servers * d.pool;
        m.allowed = d.cores * need.core_conns;
        m.poolBusy = new Frac(bookingWork, 1000 * d.servers * d.pool);
        m.dbBusy = work.over(1000 * d.cores);
        m.cost = d.servers * need.server_price + (1 + d.replicas) * d.cores * d.cores * need.core_price;
        m.changes = (d.servers != old.servers ? 1 : 0) + (d.pool != old.pool ? 1 : 0) + (d.cacheS != old.cacheS ? 1 : 0)
            + (d.replicas != old.replicas ? 1 : 0) + (d.cores != old.cores ? 1 : 0);
        return m;
    }

    private static boolean inside(long x, long low, long high) { return low <= x && x <= high; }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!inside(d.servers, 1, 60) || !inside(d.pool, 1, 50) || !inside(d.cacheS, 0, need.fresh_s) || !inside(d.replicas, 0, 8) || !inside(d.cores, 1, 64)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("servers", m.serverBusy.atMost(new Frac(75, 100)));
        out.put("connections", m.open <= m.allowed && m.poolBusy.atMost(new Frac(80, 100)));
        out.put("database", m.dbBusy.atMost(new Frac(70, 100)));
        out.put("cost", m.cost <= need.budget);
        out.put("changes", m.changes <= 3);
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
        n.views = j.num("views");
        n.bookings = j.num("bookings");
        n.server_rps = j.num("server_rps");
        n.pages = j.num("pages");
        n.fresh_s = j.num("fresh_s");
        n.read_ms = j.num("read_ms");
        n.write_ms = j.num("write_ms");
        n.core_conns = j.num("core_conns");
        n.server_price = j.num("server_price");
        n.core_price = j.num("core_price");
        n.budget = j.num("budget");
        Json d = j.get("design");
        n.design = new Design(d.num("servers"), d.num("pool"), d.num("cache_s"), d.num("replicas"), d.num("cores"));
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            Design d = Planner.mend(need);
            if (d == null) {
                System.out.println("null\nno design");
                continue;
            }
            System.out.println("{\"servers\": " + d.servers + ", \"pool\": " + d.pool + ", \"cache_s\": " + d.cacheS
                + ", \"replicas\": " + d.replicas + ", \"cores\": " + d.cores + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
