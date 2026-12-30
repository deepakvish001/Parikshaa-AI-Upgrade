import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** A disk type: its space in TB, its price, and how many percent of such disks fail in a year. */
class DiskType {
    final long tb, price, fail_percent;

    DiskType(long tb, long price, long fail_percent) {
        this.tb = tb;
        this.price = price;
        this.fail_percent = fail_percent;
    }
}

/** What the store must carry. Every name is the one in the statement. */
class Need {
    long cameras, gb_day, years, rebuild_gb, loss_one_in, slots, budget;
    List<DiskType> types;
}

class Design {
    final int type;
    final long disks, copies;

    Design(int type, long disks, long copies) {
        this.type = type;
        this.disks = disks;
        this.copies = copies;
    }
}

class Planner {
    /** The design to buy, or null when no design holds every need. */
    static Design plan(Need need) {
        long data = need.cameras * need.gb_day * 365 * need.years;
        Design best = null;
        long cheapest = Long.MAX_VALUE;
        for (int type = 0; type < need.types.size(); type++) {
            DiskType disk = need.types.get(type);
            long room = disk.tb * 1000 * 80; // hundredths of a GB that one disk may hold
            for (int copies = 1; copies <= 4; copies++) {
                long disks = Math.max(copies, (data * copies * 100 + room - 1) / room);
                Design design = new Design(type, disks, copies);
                if (disks * disk.price < cheapest && !Simulator.report(need, design).containsValue(false)) {
                    cheapest = disks * disk.price;
                    best = design;
                }
            }
        }
        return best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac filled, loss;
    long cost;
}

class Simulator {
    /** What this store holds, how safe it is and what it costs. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        DiskType disk = need.types.get(design.type);
        long data = need.cameras * need.gb_day * 365 * need.years;
        Frac p = new Frac(disk.fail_percent, 100);
        Frac hours = new Frac(disk.tb * 1000, need.rebuild_gb);
        Result m = new Result();
        m.filled = new Frac(data * design.copies, design.disks * disk.tb * 1000);
        m.loss = p.times(design.copies);
        for (int other = 1; other < design.copies; other++) m.loss = m.loss.times(p.times(hours).over(8760));
        m.cost = design.disks * disk.price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.type < 0 || d.type >= need.types.size() || d.disks < 1 || d.disks > 1000 || d.copies < 1 || d.copies > 4) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("space", m.filled.atMost(new Frac(80, 100)));
        out.put("apart", d.disks >= d.copies);
        out.put("loss", m.loss.atMost(new Frac(1, need.loss_one_in)));
        out.put("rack", d.disks <= need.slots);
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
        n.cameras = j.num("cameras");
        n.gb_day = j.num("gb_day");
        n.years = j.num("years");
        n.rebuild_gb = j.num("rebuild_gb");
        n.loss_one_in = j.num("loss_one_in");
        n.slots = j.num("slots");
        n.budget = j.num("budget");
        n.types = j.list("types").stream().map(r -> new DiskType(r.at(0).num(), r.at(1).num(), r.at(2).num())).toList();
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
            System.out.println("{\"type\": " + d.type + ", \"disks\": " + d.disks + ", \"copies\": " + d.copies + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
