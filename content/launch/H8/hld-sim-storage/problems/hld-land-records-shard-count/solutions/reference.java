import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** A type of machine: its disk in GB, the writes a second it can take, and its price. */
class Machine {
    final long gb, writes, price;

    Machine(long gb, long writes, long price) {
        this.gb = gb;
        this.writes = writes;
        this.price = price;
    }
}

/** What the store must carry. Every name is the one in the statement. */
class Need {
    long gb_now, gb_year, years, writes, big_percent, hot_percent, find_ms, ask_ms, limit_ms, budget;
    List<Machine> machines;
}

class Design {
    final int machine;
    final long shards;

    Design(int machine, long shards) {
        this.machine = machine;
        this.shards = shards;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long data = need.gb_now + need.gb_year * need.years;
        Design best = null;
        long cheapest = Long.MAX_VALUE;
        for (int i = 0; i < need.machines.size(); i++) {
            Machine machine = need.machines.get(i);
            long forSize = fewest(data, need.big_percent, machine.gb * 75);
            long forWrites = fewest(need.writes, need.hot_percent, machine.writes * 60);
            Design design = new Design(i, Math.max(forSize, forWrites));
            long cost = design.shards * machine.price;
            if (cost < cheapest && !Simulator.report(need, design).containsValue(false)) {
                cheapest = cost;
                best = design;
            }
        }
        return best;
    }

    /** The fewest shards for a total when a shard has `room` hundredths and the fullest one gets `percent` of a share. */
    private static long fewest(long total, long percent, long room) {
        return total * 100 <= room ? 1 : Math.max(2, (total * percent + room - 1) / room);
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac diskUsed, writesUsed;
    long searchMs, cost;
}

class Simulator {
    /** The largest and the busiest shard, the owner search and the price. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        Machine machine = need.machines.get(design.machine);
        long shards = design.shards;
        long big = shards > 1 ? need.big_percent : 100, hot = shards > 1 ? need.hot_percent : 100;
        long grown = need.gb_now + need.gb_year * need.years;
        Result m = new Result();
        m.diskUsed = new Frac(grown * big, 100 * shards * machine.gb);
        m.writesUsed = new Frac(need.writes * hot, 100 * shards * machine.writes);
        m.searchMs = need.find_ms + need.ask_ms * shards;
        m.cost = shards * machine.price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.machine < 0 || d.machine >= need.machines.size() || d.shards < 1 || d.shards > 200) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("size", m.diskUsed.atMost(new Frac(75, 100)));
        out.put("writes", m.writesUsed.atMost(new Frac(60, 100)));
        out.put("search", m.searchMs <= need.limit_ms);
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
        n.gb_now = j.num("gb_now");
        n.gb_year = j.num("gb_year");
        n.years = j.num("years");
        n.writes = j.num("writes");
        n.big_percent = j.num("big_percent");
        n.hot_percent = j.num("hot_percent");
        n.find_ms = j.num("find_ms");
        n.ask_ms = j.num("ask_ms");
        n.limit_ms = j.num("limit_ms");
        n.budget = j.num("budget");
        n.machines = j.list("machines").stream().map(r -> new Machine(r.at(0).num(), r.at(1).num(), r.at(2).num())).toList();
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
            System.out.println("{\"machine\": " + d.machine + ", \"shards\": " + d.shards + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
