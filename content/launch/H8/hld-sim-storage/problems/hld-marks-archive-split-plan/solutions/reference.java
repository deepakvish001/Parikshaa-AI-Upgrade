import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the archive must carry. Every name is the one in the statement. */
class Need {
    long years, gb_first, gb_year, rps_first, rps_year, shard_gb, shard_rps, move_gb, price, budget;
}

class Design {
    final long now, later, splitYear;

    Design(long now, long later, long splitYear) {
        this.now = now;
        this.later = later;
        this.splitYear = splitYear;
    }
}

class Planner {
    /** The plan to follow, or null when no design holds every need. */
    static Design plan(Need need) {
        long years = need.years, end = fewest(need, years);
        if (end > 64) return null;
        // the plan without a split: the shards of the last year from the start
        Design best = new Design(end, end, years);
        long least = end * years;
        for (long split = 1; split < years; split++) {
            long gb = need.gb_first + (split - 1) * need.gb_year;
            for (long now = fewest(need, split); now <= 64; now++) {
                for (long later = end; later <= 64; later++) {
                    long shardYears = now * split + later * (years - split);
                    if (shardYears >= least) break;
                    long both = Simulator.lcm(now, later);
                    if (gb * (both - Math.min(now, later)) <= need.move_gb * both) {
                        least = shardYears;
                        best = new Design(now, later, split);
                        break;
                    }
                }
            }
        }
        return least * need.price <= need.budget ? best : null;
    }

    /** The fewest shards that carry the data and the lookups of this year. */
    private static long fewest(Need need, long year) {
        long gb = need.gb_first + (year - 1) * need.gb_year, rps = need.rps_first + (year - 1) * need.rps_year;
        long gbRoom = 80 * need.shard_gb, rpsRoom = 70 * need.shard_rps;
        return Math.max((gb * 100 + gbRoom - 1) / gbRoom, (rps * 100 + rpsRoom - 1) / rpsRoom);
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac diskUsed = new Frac(0), rpsUsed = new Frac(0), movedGb = new Frac(0);
    long cost;
}

class Simulator {
    /** The fullest and the busiest shard of all years, the data moved and the price. Exact fractions. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        for (long year = 1; year <= need.years; year++) {
            long gb = need.gb_first + (year - 1) * need.gb_year;
            long rps = need.rps_first + (year - 1) * need.rps_year;
            long shards = year <= design.splitYear ? design.now : design.later;
            m.diskUsed = larger(m.diskUsed, new Frac(gb, shards * need.shard_gb));
            m.rpsUsed = larger(m.rpsUsed, new Frac(rps, shards * need.shard_rps));
            m.cost += shards * need.price;
            if (year == design.splitYear && year < need.years) {
                Frac stays = new Frac(Math.min(design.now, design.later), lcm(design.now, design.later));
                m.movedGb = new Frac(1).minus(stays).times(gb);
            }
        }
        return m;
    }

    private static Frac larger(Frac a, Frac b) { return a.compareTo(b) >= 0 ? a : b; }

    /** The least common multiple of two whole numbers from 1. */
    static long lcm(long a, long b) {
        long x = a, y = b;
        while (y != 0) {
            long rest = x % y;
            x = y;
            y = rest;
        }
        return a / x * b;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.now < 1 || d.now > 64 || d.later < 1 || d.later > 64 || d.splitYear < 1 || d.splitYear > 10) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("size", m.diskUsed.atMost(new Frac(80, 100)));
        out.put("load", m.rpsUsed.atMost(new Frac(70, 100)));
        out.put("moved", m.movedGb.atMost(need.move_gb));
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
        n.years = j.num("years");
        n.gb_first = j.num("gb_first");
        n.gb_year = j.num("gb_year");
        n.rps_first = j.num("rps_first");
        n.rps_year = j.num("rps_year");
        n.shard_gb = j.num("shard_gb");
        n.shard_rps = j.num("shard_rps");
        n.move_gb = j.num("move_gb");
        n.price = j.num("price");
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
            System.out.println("{\"now\": " + d.now + ", \"later\": " + d.later + ", \"split_year\": " + d.splitYear + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
