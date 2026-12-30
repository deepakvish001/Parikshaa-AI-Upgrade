import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** The day and its limits. Every name is the one in the statement. */
class Need {
    long[][] hours; // rows of rate, count
    long fixed_ms, log_us, limit_ms, max_lost, writer_price, write_price, budget;
}

class Design {
    final long batch, waitMs, writers;

    Design(long batch, long waitMs, long writers) {
        this.batch = batch;
        this.waitMs = waitMs;
        this.writers = writers;
    }
}

class Planner {
    /** The writer of the logs, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        Frac price = null;
        for (long batch = 1; batch <= 500; batch++) {
            if (!safe(need, batch, 0)) continue;
            long low = 0, high = 5000; // the longest wait that is safe
            while (low < high) {
                long middle = (low + high + 1) / 2;
                if (safe(need, batch, middle)) low = middle;
                else high = middle - 1;
            }
            Frac alone = Simulator.simulate(need, new Design(batch, low, 1)).busy; // how busy one writer would be
            Design design = new Design(batch, low, Math.max(1, alone.over(new Frac(80, 100)).up()));
            if (design.writers > 100) continue;
            Frac cost = Simulator.simulate(need, design).cost;
            if (price == null || cost.compareTo(price) < 0) {
                price = cost;
                best = design;
            }
        }
        if (best == null || !price.atMost(need.budget)) return null;
        // the shortest wait that fills the same batches: nobody gains from an open batch that no log joins
        long wait = 0;
        for (long[] row : need.hours) {
            long n = Math.min(best.batch, row[0] * best.waitMs / 1000 + 1);
            wait = Math.max(wait, ((n - 1) * 1000 + row[0] - 1) / row[0]);
        }
        return new Design(best.batch, wait, best.writers);
    }

    /** Delay and lost hold in every row. In whole numbers, because fractions are slow. */
    private static boolean safe(Need need, long batch, long wait) {
        for (long[] row : need.hours) {
            long rate = row[0], n = Math.min(batch, rate * wait / 1000 + 1);
            long close = n == batch ? (batch - 1) * 1000 : wait * rate; // ms, times rate
            if (n > need.max_lost) return false;
            if (1000 * close + rate * (1000 * need.fixed_ms + n * need.log_us) > 1000 * rate * need.limit_ms) return false;
        }
        return true;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac delay = new Frac(0), busy = new Frac(0), cost;
    long biggest;
}

class Simulator {
    /** What the writer does in each row of the day with this design. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        Frac writes = new Frac(0);
        for (long[] row : need.hours) {
            long rate = row[0], count = row[1];
            long n = Math.min(design.batch, rate * design.waitMs / 1000 + 1);
            Frac close = n == design.batch ? new Frac((n - 1) * 1000, rate) : new Frac(design.waitMs);
            Frac write = new Frac(n * need.log_us, 1000).plus(need.fixed_ms);
            m.delay = Collections.max(List.of(m.delay, close.plus(write)));
            m.busy = Collections.max(List.of(m.busy, new Frac(rate, n).times(write).over(1000 * design.writers)));
            writes = writes.plus(new Frac(count * 3600 * rate, n));
            m.biggest = Math.max(m.biggest, n);
        }
        m.cost = writes.times(need.write_price).over(1000000).plus(design.writers * need.writer_price);
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.batch < 1 || d.batch > 500 || d.waitMs < 0 || d.waitMs > 5000 || d.writers < 1 || d.writers > 100) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("delay", m.delay.atMost(need.limit_ms));
        out.put("lost", m.biggest <= need.max_lost);
        out.put("busy", m.busy.atMost(new Frac(80, 100)));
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
    static Need read(Json j) {
        Need n = new Need();
        n.hours = j.list("hours").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
        n.fixed_ms = j.num("fixed_ms");
        n.log_us = j.num("log_us");
        n.limit_ms = j.num("limit_ms");
        n.max_lost = j.num("max_lost");
        n.writer_price = j.num("writer_price");
        n.write_price = j.num("write_price");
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
            System.out.println("{\"batch\": " + d.batch + ", \"wait_ms\": " + d.waitMs + ", \"writers\": " + d.writers + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
