import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** A type of machine: the work units it can do in a second, and its price. */
class Machine {
    final long units, price;

    Machine(long units, long price) {
        this.units = units;
        this.price = price;
    }
}

/** What the database must carry. Every name is the one in the statement. */
class Need {
    long lookups, desk, writes, write_units, batch_units, apply_ms, limit_ms, budget;
    List<Machine> machines;
}

class Design {
    final int machine;
    final long replicas, batchMs;

    Design(int machine, long replicas, long batchMs) {
        this.machine = machine;
        this.replicas = replicas;
        this.batchMs = batchMs;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long writeWork = need.writes * need.write_units;
        Design best = null;
        long cheapest = Long.MAX_VALUE;
        for (int i = 0; i < need.machines.size(); i++) {
            Machine machine = need.machines.get(i);
            if ((need.desk + writeWork) * 100 > machine.units * 70) continue;
            for (long batchMs = 1; batchMs <= Math.min(500, need.limit_ms - 1); batchMs++) {
                long replicas = fewest(need, machine.units, batchMs, writeWork);
                if (replicas <= 60 && (1 + replicas) * machine.price < cheapest) {
                    cheapest = (1 + replicas) * machine.price;
                    best = new Design(i, replicas, batchMs);
                }
            }
        }
        return cheapest > need.budget ? null : best;
    }

    /** The fewest replicas that hold with this wait between batches; Long.MAX_VALUE when no number does. */
    private static long fewest(Need need, long units, long batchMs, long writeWork) {
        // the busiest a replica may be, as top / bottom: from apply / (1 - busy) <= left, and never above 80%
        long bottom = need.limit_ms - batchMs, top = bottom - need.apply_ms;
        if (top * 100 > bottom * 80) {
            top = 80;
            bottom = 100;
        }
        long fixed = writeWork * batchMs + need.batch_units * 1000;
        long room = units * top * batchMs - fixed * bottom;
        return room <= 0 ? Long.MAX_VALUE : (need.lookups * bottom * batchMs + room - 1) / room;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac primaryBusy, replicaBusy;
    Frac behindMs; // null when the replica never catches up
    long cost;
}

class Simulator {
    /** How busy both kinds of machine are, how far behind a replica is, and the price. Exact fractions. */
    static Result simulate(Need need, Design design) {
        Machine machine = need.machines.get(design.machine);
        long writeWork = need.writes * need.write_units;
        Frac batchWork = new Frac(need.batch_units * 1000, design.batchMs);
        Result m = new Result();
        m.primaryBusy = new Frac(need.desk + writeWork, machine.units);
        m.replicaBusy = new Frac(need.lookups, design.replicas).plus(writeWork).plus(batchWork).over(machine.units);
        if (m.replicaBusy.below(1)) m.behindMs = new Frac(need.apply_ms).over(new Frac(1).minus(m.replicaBusy)).plus(design.batchMs);
        m.cost = (1 + design.replicas) * machine.price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.machine < 0 || d.machine >= need.machines.size() || d.replicas < 1 || d.replicas > 60 || d.batchMs < 1 || d.batchMs > 500) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("primary", m.primaryBusy.atMost(new Frac(70, 100)));
        out.put("replicas", m.replicaBusy.atMost(new Frac(80, 100)));
        out.put("behind", m.behindMs != null && m.behindMs.atMost(need.limit_ms));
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
        n.lookups = j.num("lookups");
        n.desk = j.num("desk");
        n.writes = j.num("writes");
        n.write_units = j.num("write_units");
        n.batch_units = j.num("batch_units");
        n.apply_ms = j.num("apply_ms");
        n.limit_ms = j.num("limit_ms");
        n.budget = j.num("budget");
        n.machines = j.list("machines").stream().map(r -> new Machine(r.at(0).num(), r.at(1).num())).toList();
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
            System.out.println("{\"machine\": " + d.machine + ", \"replicas\": " + d.replicas + ", \"batch_ms\": " + d.batchMs + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
