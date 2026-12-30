import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the plaza must carry. Every name is the one in the statement. */
class Need {
    long rate, server_rps, lanes, lost_limit, alarms_a_day, server_price, check_price, budget;
    long[][] misses; // rows of seconds, per_thousand
}

class Design {
    final long servers, intervalS, timeoutS, threshold;

    Design(long servers, long intervalS, long timeoutS, long threshold) {
        this.servers = servers;
        this.intervalS = intervalS;
        this.timeoutS = timeoutS;
        this.threshold = threshold;
    }
}

class Planner {
    /** The servers and their check, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        Frac lowest = new Frac(need.budget);
        for (long[] row : need.misses) {
            for (long interval = 1; interval <= 30; interval++) {
                // room for requests on a server, in units of 1 / (100 * interval)
                long room = 70 * need.server_rps * interval - 100 * need.lanes;
                if (room <= 0) continue;
                for (long threshold = 1; threshold <= 8; threshold++) {
                    long notice = interval * threshold + row[0];
                    long byLoad = 1 + up(need.rate * 100 * interval, room);
                    long byLoss = up(need.rate * notice, need.lost_limit);
                    long servers = Math.max(2, Math.max(byLoad, byLoss));
                    if (servers > 200) continue;
                    Design design = new Design(servers, interval, row[0], threshold);
                    Result m = Simulator.simulate(need, design);
                    if (m.alarms.atMost(need.alarms_a_day) && m.cost.atMost(lowest)) {
                        lowest = m.cost;
                        best = design;
                    }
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
    long notice;
    Frac lost, alarms, load, cost;
}

class Simulator {
    /** The plaza's servers with this design. Every value is an exact fraction. */
    static Result simulate(Need need, Design design) {
        long perThousand = 0;
        for (long[] row : need.misses) if (row[0] <= design.timeoutS) perThousand = row[1];
        Frac checks = new Frac(need.lanes, design.intervalS); // a second, on each server
        Result m = new Result();
        m.notice = design.intervalS * design.threshold + design.timeoutS; // it dies just after a good check
        m.lost = new Frac(need.rate * m.notice, design.servers);
        m.alarms = checks.times(design.servers * 86400);
        for (int i = 0; i < design.threshold; i++) m.alarms = m.alarms.times(new Frac(perThousand, 1000));
        m.load = new Frac(need.rate, design.servers - 1).plus(checks);
        m.cost = checks.times(need.check_price).plus(need.server_price).times(design.servers);
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.servers < 2 || d.servers > 200 || d.intervalS < 1 || d.intervalS > 30 || d.timeoutS < 1 || d.timeoutS > 10 || d.threshold < 1 || d.threshold > 8) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("lost", m.lost.atMost(need.lost_limit));
        out.put("alarms", m.alarms.atMost(need.alarms_a_day));
        out.put("load", m.load.atMost(new Frac(70 * need.server_rps, 100)));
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
        n.rate = j.num("rate");
        n.server_rps = j.num("server_rps");
        n.lanes = j.num("lanes");
        n.lost_limit = j.num("lost_limit");
        n.alarms_a_day = j.num("alarms_a_day");
        n.server_price = j.num("server_price");
        n.check_price = j.num("check_price");
        n.budget = j.num("budget");
        n.misses = j.list("misses").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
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
            System.out.println("{\"servers\": " + d.servers + ", \"interval_s\": " + d.intervalS + ", \"timeout_s\": " + d.timeoutS + ", \"threshold\": " + d.threshold + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
