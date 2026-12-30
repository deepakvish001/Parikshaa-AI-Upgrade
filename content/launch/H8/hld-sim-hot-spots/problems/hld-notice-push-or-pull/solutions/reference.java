import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the feed must carry. Every name is the one in the statement. */
class Need {
    long users, opens, node_ops, read_ms, write_ms, open_ms, reach_s, worker_price, node_price, budget;
    List<Group> groups; // sizes rising
}

record Group(long followers, long accounts, long posts) {}

class Design {
    final long line, workers, nodes;

    Design(long line, long workers, long nodes) {
        this.line = line;
        this.workers = workers;
        this.nodes = nodes;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        Frac pushes = new Frac(0);
        for (int pushed = 0; pushed <= need.groups.size(); pushed++) { // so many of the smallest groups
            long line = 0;
            if (pushed > 0) {
                Group last = need.groups.get(pushed - 1);
                line = last.followers();
                pushes = pushes.plus(new Frac(line * last.posts(), 3600));
            }
            for (long nodes = 1; nodes <= 100 && nodes * need.node_price <= need.budget; nodes++) {
                Frac busy = Simulator.simulate(need, new Design(line, 0, nodes)).busy;
                if (!busy.below(1)) continue;
                // What all workers must do in a second: the steady pushes, and the largest account in time.
                Frac wanted = pushes.plus(new Frac(line, need.reach_s));
                Frac speed = new Frac(1).minus(busy).times(1000).over(need.write_ms);
                if (!wanted.atMost(speed.times(500))) continue;
                Design design = new Design(line, wanted.over(speed).up(), nodes);
                if (!Simulator.report(need, design).containsValue(false)) return design;
            }
        }
        return null;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac busy;
    Frac openMs; // null when the store cannot keep up
    Frac reachS; // null when the store or the workers cannot keep up
    long cost;
}

class Simulator {
    /** The store, one opening of the app and the slowest push at the peak, in exact fractions. */
    static Result simulate(Need need, Design design) {
        Frac pushes = new Frac(0), pulled = new Frac(0);
        long largest = 0;
        for (Group group : need.groups) {
            if (group.followers() <= design.line) {
                pushes = pushes.plus(new Frac(group.followers() * group.posts(), 3600));
                largest = group.followers(); // the sizes rise
            } else {
                pulled = pulled.plus(new Frac(group.followers() * group.accounts(), need.users));
            }
        }
        Frac lookups = pulled.plus(1);
        Result m = new Result();
        m.busy = lookups.times(need.opens).plus(pushes).over(design.nodes * need.node_ops);
        if (m.busy.below(1)) {
            Frac free = new Frac(1).minus(m.busy);
            m.openMs = lookups.times(need.read_ms).over(free);
            Frac spare = free.times(design.workers * 1000).over(need.write_ms).minus(pushes); // the rate over the steady pushes
            if (largest == 0) m.reachS = new Frac(0);
            else if (!spare.atMost(0)) m.reachS = new Frac(largest).over(spare);
        }
        m.cost = design.workers * need.worker_price + design.nodes * need.node_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.line < 0 || d.line > 10_000_000 || d.workers < 0 || d.workers > 500 || d.nodes < 1 || d.nodes > 100) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("store", m.busy.atMost(new Frac(70, 100)));
        out.put("open_time", m.openMs != null && m.openMs.atMost(need.open_ms));
        out.put("reach", m.reachS != null && m.reachS.atMost(need.reach_s));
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
        n.users = j.num("users");
        n.opens = j.num("opens");
        n.node_ops = j.num("node_ops");
        n.read_ms = j.num("read_ms");
        n.write_ms = j.num("write_ms");
        n.open_ms = j.num("open_ms");
        n.reach_s = j.num("reach_s");
        n.worker_price = j.num("worker_price");
        n.node_price = j.num("node_price");
        n.budget = j.num("budget");
        n.groups = j.list("groups").stream().map(r -> new Group(r.at(0).num(), r.at(1).num(), r.at(2).num())).toList();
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
            System.out.println("{\"line\": " + d.line + ", \"workers\": " + d.workers + ", \"nodes\": " + d.nodes + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
