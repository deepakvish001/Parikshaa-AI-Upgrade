import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the service must carry. Every name is the one in the statement. */
class Need {
    long viewers, joiners, late_s, burst, answers, edge_ops, edge_conns, origin_ops, edge_price, origin_price, budget;
}

class Design {
    final long push, every, keep, edges, origins;

    Design(long push, long every, long keep, long edges, long origins) {
        this.push = push;
        this.every = every;
        this.keep = keep;
        this.edges = edges;
        this.origins = origins;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long phones = need.viewers + need.joiners;
        Frac edgePower = new Frac(80 * need.edge_ops, 100), originPower = new Frac(80 * need.origin_ops, 100);
        // push: the whole burst sent in time, and a connection for each phone
        long edges = Math.max(new Frac(phones * need.burst, need.late_s).over(edgePower).up(), new Frac(phones, need.edge_conns).up());
        long origins = 1 + new Frac(edges * need.answers * need.burst).over(originPower).up();
        List<Design> designs = new ArrayList<>(List.of(new Design(1, 1, 0, edges, origins)));
        // poll: every split of the seconds that a score may be late
        for (long every = 1; every <= need.late_s; every++) {
            long keep = need.late_s - every;
            Frac load = new Frac(phones, every);
            edges = load.over(edgePower).up();
            if (keep > 0 && new Frac(edges * need.answers, keep).atMost(load)) load = new Frac(edges * need.answers, keep);
            designs.add(new Design(0, every, keep, edges, 1 + load.over(originPower).up()));
        }
        Design best = null;
        long price = need.budget + 1;
        for (Design design : designs) {
            long cost = design.edges * need.edge_price + design.origins * need.origin_price;
            if (design.edges > 500 || design.origins > 50 || cost >= price) continue;
            price = cost;
            best = design;
        }
        return best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    boolean edgeOk, originOk;
    Frac late;
    long cost;
}

class Simulator {
    /** The seconds of the raid. Loads and rooms are operations a second of all servers together, as exact fractions. */
    static Result simulate(Need need, Design d) {
        long phones = need.viewers + need.joiners;
        Frac edgeRoom = new Frac(80 * d.edges * need.edge_ops, 100);
        Frac originRoom = new Frac(80 * (d.origins - 1) * need.origin_ops, 100);
        Frac originLoad;
        Result m = new Result();
        if (d.push == 1) {
            m.edgeOk = phones <= d.edges * need.edge_conns;
            originLoad = new Frac(d.edges * need.answers * need.burst);
            m.late = new Frac(phones * need.burst).over(edgeRoom);
        } else {
            Frac asked = new Frac(phones, d.every);
            m.edgeOk = asked.atMost(edgeRoom);
            originLoad = asked;
            if (d.keep > 0) {
                Frac fetched = new Frac(d.edges * need.answers, d.keep);
                if (fetched.atMost(asked)) originLoad = fetched;
            }
            m.late = new Frac(d.every + d.keep);
        }
        m.originOk = originLoad.atMost(originRoom);
        m.cost = d.edges * need.edge_price + d.origins * need.origin_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!inside(d.push, 0, 1) || !inside(d.every, 1, 60) || !inside(d.keep, 0, 60) || !inside(d.edges, 1, 500) || !inside(d.origins, 2, 50)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("edge", m.edgeOk);
        out.put("origin", m.originOk);
        out.put("fresh", m.late.atMost(need.late_s));
        out.put("cost", m.cost <= need.budget);
        return out;
    }

    private static boolean inside(long x, long low, long high) { return low <= x && x <= high; }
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
        n.viewers = j.num("viewers");
        n.joiners = j.num("joiners");
        n.late_s = j.num("late_s");
        n.burst = j.num("burst");
        n.answers = j.num("answers");
        n.edge_ops = j.num("edge_ops");
        n.edge_conns = j.num("edge_conns");
        n.origin_ops = j.num("origin_ops");
        n.edge_price = j.num("edge_price");
        n.origin_price = j.num("origin_price");
        n.budget = j.num("budget");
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
            System.out.println("{\"push\": " + d.push + ", \"every\": " + d.every + ", \"keep\": " + d.keep
                + ", \"edges\": " + d.edges + ", \"origins\": " + d.origins + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
