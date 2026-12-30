import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the zone must store. Every name is the one in the statement. */
class Need {
    long scans, scan_us, batch_us, limit_ms, lose, total_gb, disk_gb, machine_price, disk_price, budget;
    long[][] zips; // rows of left, us
}

class Design {
    final long machines, disks, batch;
    final int zip;

    Design(long machines, long disks, long batch, int zip) {
        this.machines = machines;
        this.disks = disks;
        this.batch = batch;
        this.zip = zip;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        for (int zip = 0; zip < need.zips.length; zip++) {
            for (long machines = 1; machines <= 100; machines++) {
                long gb = 100 * machines * need.disk_gb;
                long disks = Math.max(1, (need.total_gb * need.zips[zip][0] + gb - 1) / gb);
                if (disks > 12 || machines * (need.machine_price + disks * need.disk_price) > need.budget) continue;
                long most = Math.min(200, need.lose / machines + 1);
                for (long batch = 1; batch <= most; batch++) {
                    Design design = new Design(machines, disks, batch, zip);
                    if (!Simulator.report(need, design).containsValue(false)) return design;
                }
            }
        }
        return null;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac freshUs; // null when the machine cannot keep up
    long lost, hasGb, cost;
    Frac needsGb;
}

class Simulator {
    /** What one machine does with its scans, what a power cut takes, the room and the cost. Exact numbers. */
    static Result simulate(Need need, Design d) {
        long left = need.zips[d.zip][0], us = need.zips[d.zip][1];
        long work = d.batch * (need.scan_us + us) + need.batch_us; // microseconds for one batch
        long load = need.scans * work, room = d.machines * d.batch * 1_000_000;
        Result m = new Result();
        if (load < room) {
            Frac fill = new Frac((d.batch - 1) * d.machines * 1_000_000, need.scans);
            m.freshUs = fill.plus(new Frac(work * room, room - load));
        }
        m.lost = d.machines * (d.batch - 1);
        m.hasGb = d.machines * d.disks * need.disk_gb;
        m.needsGb = new Frac(need.total_gb * left, 100);
        m.cost = d.machines * (need.machine_price + d.disks * need.disk_price);
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        boolean isDesign = inside(d.machines, 1, 100) && inside(d.disks, 1, 12) && inside(d.batch, 1, 200) && inside(d.zip, 0, need.zips.length - 1);
        if (!isDesign) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("fresh", m.freshUs != null && m.freshUs.atMost(need.limit_ms * 1000));
        out.put("power_cut", m.lost <= need.lose);
        out.put("room", m.needsGb.atMost(m.hasGb));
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
        n.scans = j.num("scans");
        n.scan_us = j.num("scan_us");
        n.batch_us = j.num("batch_us");
        n.limit_ms = j.num("limit_ms");
        n.lose = j.num("lose");
        n.total_gb = j.num("total_gb");
        n.disk_gb = j.num("disk_gb");
        n.machine_price = j.num("machine_price");
        n.disk_price = j.num("disk_price");
        n.budget = j.num("budget");
        n.zips = j.list("zips").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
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
            System.out.println("{\"machines\": " + d.machines + ", \"disks\": " + d.disks + ", \"batch\": " + d.batch + ", \"zip\": " + d.zip + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
