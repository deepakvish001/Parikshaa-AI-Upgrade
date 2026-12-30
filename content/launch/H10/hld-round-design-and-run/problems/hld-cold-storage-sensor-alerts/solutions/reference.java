import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** The sensors, the parts to rent and the limits. Every name is the one in the statement. */
class Need {
    long sensors, every_s, part_rps, call_ms, row_ms, check_rps, sms_s, away_s, catch_s;
    long node_writes, node_gb, keep_days, part_price, worker_price, node_price, budget;
}

class Design {
    final long partitions, workers, batch, checkers, nodes;

    Design(long partitions, long workers, long batch, long checkers, long nodes) {
        this.partitions = partitions;
        this.workers = workers;
        this.batch = batch;
        this.checkers = checkers;
        this.nodes = nodes;
    }
}

class Planner {
    /** a / b rounded up. */
    static long up(long a, long b) { return (a + b - 1) / b; }

    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long sensors = need.sensors, every = need.every_s;
        long forRate = up(sensors, every * need.part_rps);
        long forDisk = up(sensors * 86400 * need.keep_days * 200, every * need.node_gb * 1_000_000_000);
        long enoughCheckers = up(sensors, every * need.check_rps);
        Design best = null;
        long price = need.budget + 1;
        for (long batch = 1; batch <= 500; batch++) {
            long batchMs = need.call_ms + batch * need.row_ms;
            long workers = up(sensors * (need.away_s + need.catch_s) * batchMs, every * 1000 * batch * need.catch_s);
            long nodes = Math.max(forDisk, up(1000 * workers, batchMs * need.node_writes));
            if (workers > 200 || nodes > 100) continue;
            // times sensors, so that nothing is divided
            boolean quick = 1000 * batch * workers * every + (batchMs + 1000 * need.sms_s) * sensors <= 10000 * sensors;
            if (!quick && 1 + need.sms_s > 10) continue;
            long checkers = quick ? 0 : enoughCheckers;
            long partitions = Math.max(forRate, Math.max(workers, checkers));
            if (partitions > 200) continue;
            Design design = new Design(partitions, workers, batch, checkers, nodes);
            long cost = Simulator.simulate(need, design).cost;
            if (cost < price) {
                price = cost;
                best = design;
            }
        }
        return best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac partBusy, alertS, checkBusy, written, toWrite, writeBusy, diskBusy;
    long cost;
}

class Simulator {
    /** The pipeline on a normal day, and while it clears the pile. The numbers are exact fractions. */
    static Result simulate(Need need, Design d) {
        Frac r = new Frac(need.sensors, need.every_s);
        long batchMs = need.call_ms + d.batch * need.row_ms;
        Frac batches = new Frac(1000 * d.workers, batchMs); // a second, when no worker pauses
        Frac seen = d.checkers > 0 ? new Frac(1) : new Frac(d.batch * d.workers).over(r).plus(new Frac(batchMs, 1000));
        Result m = new Result();
        m.partBusy = r.over(d.partitions * need.part_rps);
        m.alertS = seen.plus(need.sms_s);
        m.checkBusy = d.checkers > 0 ? r.over(d.checkers * need.check_rps) : new Frac(0);
        m.written = batches.times(d.batch * need.catch_s);
        m.toWrite = r.times(need.away_s + need.catch_s);
        m.writeBusy = batches.over(d.nodes * need.node_writes);
        m.diskBusy = r.times(86400 * need.keep_days * 200).over(d.nodes * need.node_gb * 1_000_000_000);
        m.cost = d.partitions * need.part_price + (d.workers + d.checkers) * need.worker_price + d.nodes * need.node_price;
        return m;
    }

    private static boolean inside(long x, long low, long high) { return low <= x && x <= high; }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!inside(d.partitions, 1, 200) || !inside(d.workers, 1, 200) || !inside(d.batch, 1, 500) || !inside(d.checkers, 0, 200) || !inside(d.nodes, 1, 100)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("queue", m.partBusy.atMost(1) && d.partitions >= Math.max(d.workers, d.checkers));
        out.put("alerts", m.alertS.atMost(10) && m.checkBusy.atMost(1));
        out.put("catch_up", m.toWrite.atMost(m.written));
        out.put("store", m.writeBusy.atMost(1) && m.diskBusy.atMost(1));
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
        n.sensors = j.num("sensors");
        n.every_s = j.num("every_s");
        n.part_rps = j.num("part_rps");
        n.call_ms = j.num("call_ms");
        n.row_ms = j.num("row_ms");
        n.check_rps = j.num("check_rps");
        n.sms_s = j.num("sms_s");
        n.away_s = j.num("away_s");
        n.catch_s = j.num("catch_s");
        n.node_writes = j.num("node_writes");
        n.node_gb = j.num("node_gb");
        n.keep_days = j.num("keep_days");
        n.part_price = j.num("part_price");
        n.worker_price = j.num("worker_price");
        n.node_price = j.num("node_price");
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
            System.out.println("{\"partitions\": " + d.partitions + ", \"workers\": " + d.workers + ", \"batch\": " + d.batch
                + ", \"checkers\": " + d.checkers + ", \"nodes\": " + d.nodes + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
