import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the counter must carry. Every name is the one in the statement. */
class Need {
    long votes, servers, write_ms, read_ms, max_age_ms, max_loss, part_price, reader_price, budget;
}

class Design {
    final long parts, readers, holdMs, refreshMs;

    Design(long parts, long readers, long holdMs, long refreshMs) {
        this.parts = parts;
        this.readers = readers;
        this.holdMs = holdMs;
        this.refreshMs = refreshMs;
    }
}

class Planner {
    /** The design to use, or null when no design holds every need. */
    static Design plan(Need need) {
        // The longest hold a crash allows, rounded down to a step of 100.
        long longest = Math.min(5000, need.max_loss * 1000 * need.servers / need.votes / 100 * 100);
        for (long readers = 1; readers <= 20; readers++) {
            for (long parts = 1; parts <= 100; parts++) {
                if (parts * need.part_price + readers * need.reader_price > need.budget) break;
                long left = need.max_age_ms - (parts + readers - 1) / readers * need.read_ms;
                for (long hold = 0; hold <= longest; hold += 100) {
                    long refresh = Math.min(10000, (left - hold) / 100 * 100); // all that the age still allows
                    if (refresh < 100) break;
                    if (fits(need, parts, hold, refresh)) return new Design(parts, readers, hold, refresh);
                }
            }
        }
        return null;
    }

    /** At most 700 ms of work a second on a part? Whole numbers only: both sides are multiplied out. */
    private static boolean fits(Need need, long parts, long hold, long refresh) {
        long sums = hold > 0 ? need.servers * 1000 : need.votes, each = Math.max(1, hold);
        long writing = sums * need.write_ms * refresh;
        long reading = 1000 * need.read_ms * parts * each;
        return writing + reading <= 700 * parts * each * refresh;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac busyMs, lost;
    long ageMs, cost;
}

class Simulator {
    /** What the parts, the screen and a crash look like in the final minute, in exact numbers. */
    static Result simulate(Need need, Design design) {
        Frac writes = design.holdMs > 0 ? new Frac(need.servers * 1000, design.holdMs) : new Frac(need.votes);
        Frac writeBusy = writes.over(design.parts).times(need.write_ms);
        Frac readBusy = new Frac(1000 * need.read_ms, design.refreshMs);
        long roundMs = (design.parts + design.readers - 1) / design.readers * need.read_ms; // the longest list of parts, rounded up
        Result m = new Result();
        m.busyMs = writeBusy.plus(readBusy);
        m.ageMs = design.holdMs + design.refreshMs + roundMs;
        m.lost = new Frac(need.votes * design.holdMs, 1000 * need.servers);
        m.cost = design.parts * need.part_price + design.readers * need.reader_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        boolean inside = 1 <= d.parts && d.parts <= 100 && 1 <= d.readers && d.readers <= 20
                && 0 <= d.holdMs && d.holdMs <= 5000 && 100 <= d.refreshMs && d.refreshMs <= 10000;
        if (!inside || d.holdMs % 100 != 0 || d.refreshMs % 100 != 0) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("busy", m.busyMs.atMost(700));
        out.put("age", m.ageMs <= need.max_age_ms);
        out.put("loss", m.lost.atMost(need.max_loss));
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
        n.votes = j.num("votes");
        n.servers = j.num("servers");
        n.write_ms = j.num("write_ms");
        n.read_ms = j.num("read_ms");
        n.max_age_ms = j.num("max_age_ms");
        n.max_loss = j.num("max_loss");
        n.part_price = j.num("part_price");
        n.reader_price = j.num("reader_price");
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
            System.out.println("{\"parts\": " + d.parts + ", \"readers\": " + d.readers + ", \"hold_ms\": " + d.holdMs + ", \"refresh_ms\": " + d.refreshMs + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
