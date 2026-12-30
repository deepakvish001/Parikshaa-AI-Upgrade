import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** The listeners of one region: near (in India) or far (abroad). */
class Region {
    long rps, origin_ms, edge_ms, cdn_price;
}

/** What the archive must carry. Every name is the one in the statement. */
class Need {
    Region near, far;
    long hit_percent, server_rps, serve_ms, near_limit_ms, far_limit_ms, server_price, budget;
}

class Design {
    final long nearCdn, farCdn, servers;

    Design(long nearCdn, long farCdn, long servers) {
        this.nearCdn = nearCdn;
        this.farCdn = farCdn;
        this.servers = servers;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        Frac cheapest = null;
        for (int near = 0; near <= 10; near++) {
            for (int far = 0; far <= 10; far++) {
                int low = 1, high = 200;
                if (!holds(need, new Design(near, far, high))) continue;
                while (low < high) {
                    int middle = (low + high) / 2;
                    if (holds(need, new Design(near, far, middle))) high = middle;
                    else low = middle + 1;
                }
                Design design = new Design(near, far, low);
                Frac cost = Simulator.simulate(need, design).cost;
                if (best == null || cost.compareTo(cheapest) < 0) {
                    cheapest = cost;
                    best = design;
                }
            }
        }
        return best == null || !cheapest.atMost(need.budget) ? null : best;
    }

    /** Everything but the budget. */
    private static boolean holds(Need need, Design design) {
        Map<String, Boolean> held = Simulator.report(need, design);
        return held.get("origin") && held.get("near_time") && held.get("far_time");
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac atOrigin, busy;
    Frac nearMs, farMs; // null when the origin cannot keep up
    Frac cost;
}

class Simulator {
    /** One second of the archive at its peak. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        Frac nearShare = new Frac(design.nearCdn, 10), farShare = new Frac(design.farCdn, 10);
        // the part of the requests that reaches the origin
        Frac nearOn = new Frac(1).minus(nearShare.times(need.hit_percent).over(100));
        Frac farOn = new Frac(1).minus(farShare.times(need.hit_percent).over(100));
        Result m = new Result();
        m.atOrigin = nearOn.times(need.near.rps).plus(farOn.times(need.far.rps));
        m.busy = m.atOrigin.over(design.servers * need.server_rps);
        if (m.busy.below(1)) {
            Frac wait = new Frac(need.serve_ms).over(new Frac(1).minus(m.busy));
            m.nearMs = nearShare.times(need.near.edge_ms).plus(nearOn.times(wait.plus(need.near.origin_ms)));
            m.farMs = farShare.times(need.far.edge_ms).plus(farOn.times(wait.plus(need.far.origin_ms)));
        }
        m.cost = new Frac(design.servers * need.server_price)
            .plus(nearShare.times(need.near.rps * need.near.cdn_price).over(1000))
            .plus(farShare.times(need.far.rps * need.far.cdn_price).over(1000));
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.nearCdn < 0 || d.nearCdn > 10 || d.farCdn < 0 || d.farCdn > 10 || d.servers < 1 || d.servers > 200) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("origin", m.busy.atMost(new Frac(70, 100)));
        out.put("near_time", m.nearMs != null && m.nearMs.atMost(need.near_limit_ms));
        out.put("far_time", m.farMs != null && m.farMs.atMost(need.far_limit_ms));
        out.put("cost", m.cost.atMost(need.budget));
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
    static Region region(Json j) {
        Region r = new Region();
        r.rps = j.num("rps");
        r.origin_ms = j.num("origin_ms");
        r.edge_ms = j.num("edge_ms");
        r.cdn_price = j.num("cdn_price");
        return r;
    }

    static Need read(Json j) {
        Need n = new Need();
        n.hit_percent = j.num("hit_percent");
        n.server_rps = j.num("server_rps");
        n.serve_ms = j.num("serve_ms");
        n.near_limit_ms = j.num("near_limit_ms");
        n.far_limit_ms = j.num("far_limit_ms");
        n.server_price = j.num("server_price");
        n.budget = j.num("budget");
        n.near = region(j.get("near"));
        n.far = region(j.get("far"));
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
            System.out.println("{\"near_cdn\": " + d.nearCdn + ", \"far_cdn\": " + d.farCdn + ", \"servers\": " + d.servers + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
