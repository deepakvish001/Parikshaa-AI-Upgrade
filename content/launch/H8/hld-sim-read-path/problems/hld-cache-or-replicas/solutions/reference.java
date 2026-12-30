import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the site must carry. Every name is the one in the statement. */
class Need {
    long reads, writes, server_rps, db_rps, db_ms, limit_ms, server_price, gb_price, replica_price, budget;
    long[][] hits; // rows of gb, percent
}

class Design {
    final long servers, cacheGb, replicas;

    Design(long servers, long cacheGb, long replicas) {
        this.servers = servers;
        this.cacheGb = cacheGb;
        this.replicas = replicas;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long load = need.reads + need.writes;
        long servers = (load * 100 + 70 * need.server_rps - 1) / (70 * need.server_rps);
        Design best = null;
        long price = Long.MAX_VALUE;
        for (long[] row : need.hits) {
            for (int replicas = 0; replicas <= 50; replicas++) {
                Design design = new Design(servers, row[0], replicas);
                Map<String, Boolean> held = Simulator.report(need, design);
                if (held.getOrDefault("database", false) && held.get("read_time")) {
                    long cost = Simulator.simulate(need, design).cost;
                    if (cost < price) {
                        price = cost;
                        best = design;
                    }
                    break;
                }
            }
        }
        return price > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac serverBusy, dbBusy;
    Frac readMs; // null when the database cannot keep up
    long cost;
}

class Simulator {
    /** What the site does at its peak with this design. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        long hit = 0;
        for (long[] row : need.hits) if (row[0] <= design.cacheGb) hit = Math.max(hit, row[1]);
        Frac fromDb = new Frac(need.reads * (100 - hit), 100);
        Result m = new Result();
        m.serverBusy = new Frac(need.reads + need.writes, design.servers * need.server_rps);
        m.dbBusy = fromDb.over(Math.max(1, design.replicas)).plus(need.writes).over(need.db_rps);
        if (m.dbBusy.below(1)) m.readMs = fromDb.times(need.db_ms).over(new Frac(1).minus(m.dbBusy)).over(need.reads).plus(2);
        m.cost = design.servers * need.server_price + design.cacheGb * need.gb_price + design.replicas * need.replica_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.servers < 1 || d.servers > 500 || d.cacheGb < 0 || d.cacheGb > 512 || d.replicas < 0 || d.replicas > 50) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("servers", m.serverBusy.atMost(new Frac(70, 100)));
        out.put("database", m.dbBusy.atMost(new Frac(80, 100)));
        out.put("read_time", m.readMs != null && m.readMs.atMost(need.limit_ms));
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
        n.reads = j.num("reads");
        n.writes = j.num("writes");
        n.server_rps = j.num("server_rps");
        n.db_rps = j.num("db_rps");
        n.db_ms = j.num("db_ms");
        n.limit_ms = j.num("limit_ms");
        n.server_price = j.num("server_price");
        n.gb_price = j.num("gb_price");
        n.replica_price = j.num("replica_price");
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
            System.out.println("{\"servers\": " + d.servers + ", \"cache_gb\": " + d.cacheGb + ", \"replicas\": " + d.replicas + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
