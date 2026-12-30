import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the board must carry. Every name is the one in the statement. */
class Need {
    long calls, server_rps, zone_fee, limit_ms, budget;
    long[] price, ms; // of the zones a, b, c, in this order
}

class Design {
    final long a, b, c;

    Design(long a, long b, long c) {
        this.a = a;
        this.b = b;
        this.c = c;
    }
}

class Planner {
    /** The servers in each zone, or null when no design holds every need. */
    static Design plan(Need need) {
        long whole = up(need.calls * 100, 50 * need.server_rps), left = up(need.calls * 100, 85 * need.server_rps);
        long lateA = need.ms[0] - need.limit_ms, lateB = need.ms[1] - need.limit_ms, lateC = need.ms[2] - need.limit_ms;
        Design best = null;
        long lowest = need.budget + 1;
        for (long a = 0; a <= 40; a++) {
            for (long b = 0; b <= 40; b++) {
                if (a + b < left) continue;
                long c = Math.max(Math.max(0, whole - a - b), Math.max(left - a, left - b));
                long over = a * lateA + b * lateB;
                if (over + c * lateC > 0) {
                    if (lateC >= 0) continue;
                    c = up(over, -lateC); // so many quick servers bring the mean down
                }
                if (c > 40) continue;
                Design design = new Design(a, b, c);
                long cost = Simulator.simulate(need, design).cost;
                if (cost < lowest) {
                    lowest = cost;
                    best = design;
                }
            }
        }
        return best;
    }

    private static long up(long x, long y) {
        return (x + y - 1) / y;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac normal, answerMs; // null without servers
    final Frac[] lost = new Frac[3]; // with zone a, b, c gone; null when nobody is left
    long cost;
}

class Simulator {
    /** The dispatch board at its peak: all zones up, and then with each zone lost in turn. */
    static Result simulate(Need need, Design design) {
        long[] count = {design.a, design.b, design.c};
        long whole = design.a + design.b + design.c, waits = 0;
        Result m = new Result();
        for (int z = 0; z < 3; z++) {
            long left = whole - count[z];
            if (left > 0) m.lost[z] = new Frac(need.calls, left * need.server_rps);
            waits += count[z] * need.ms[z];
            m.cost += count[z] * need.price[z] + (count[z] > 0 ? need.zone_fee : 0);
        }
        if (whole > 0) {
            m.normal = new Frac(need.calls, whole * need.server_rps);
            m.answerMs = new Frac(waits, whole);
        }
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.a < 0 || d.a > 40 || d.b < 0 || d.b > 40 || d.c < 0 || d.c > 40) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("normal", m.normal != null && m.normal.atMost(new Frac(50, 100)));
        out.put("zone_lost", Arrays.stream(m.lost).allMatch(busy -> busy != null && busy.atMost(new Frac(85, 100))));
        out.put("answer_ms", m.answerMs != null && m.answerMs.atMost(need.limit_ms));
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
        n.calls = j.num("calls");
        n.server_rps = j.num("server_rps");
        n.zone_fee = j.num("zone_fee");
        n.limit_ms = j.num("limit_ms");
        n.budget = j.num("budget");
        Json price = j.get("price"), ms = j.get("ms");
        n.price = new long[] {price.num("a"), price.num("b"), price.num("c")};
        n.ms = new long[] {ms.num("a"), ms.num("b"), ms.num("c")};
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
            System.out.println("{\"a\": " + d.a + ", \"b\": " + d.b + ", \"c\": " + d.c + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
