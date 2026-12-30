import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** The payments, the bank and the limits. Every name is the one in the statement. */
class Need {
    long payments, copy_ms, gap_ms, wait_ms, paid_of_10000, bank_calls, workers, server_price, zone_price, budget;
    long[][] answers; // rows of ms, percent
}

class Design {
    final long zones, servers, timeoutMs, tries;

    Design(long zones, long servers, long timeoutMs, long tries) {
        this.zones = zones;
        this.servers = servers;
        this.timeoutMs = timeoutMs;
        this.tries = tries;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        long price = need.budget + 1;
        for (long[] row : need.answers) {
            for (int tries = 1; tries <= 5; tries++) {
                for (int zones = 2; zones <= 4; zones++) {
                    // with one server in each zone: how busy are its workers?
                    Design one = new Design(zones, 1, row[0], tries);
                    Map<String, Boolean> held = Simulator.report(need, one);
                    if (!held.get("paid") || !held.get("bank") || !held.get("wait")) continue;
                    long servers = Simulator.simulate(need, one).workerBusy.times(new Frac(100, 70)).up();
                    long cost = zones * (need.zone_price + servers * need.server_price);
                    if (servers <= 100 && cost < price) {
                        price = cost;
                        best = new Design(zones, servers, row[0], tries);
                    }
                }
            }
        }
        return best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac paid, bankCalls;
    Frac workerBusy; // null when no zone is left
    long waitMs, cost;
}

class Simulator {
    /** The gateway at its peak with one zone down. The numbers are exact fractions. */
    static Result simulate(Need need, Design d) {
        long held = 0, answered = 0;
        for (long[] row : need.answers) {
            if (row[0] > d.timeoutMs) continue;
            held += (row[1] - answered) * row[0];
            answered = row[1];
        }
        Frac cut = new Frac(100 - answered, 100);
        Frac callMs = new Frac(held, 100).plus(cut.times(d.timeoutMs));
        Frac calls = new Frac(0), failed = new Frac(1);
        for (int k = 0; k < d.tries; k++) {
            calls = calls.plus(failed);
            failed = failed.times(cut);
        }
        long copy = (d.zones - 1) * need.copy_ms;
        Frac busy = calls.times(callMs).plus(copy).times(new Frac(need.payments, 1000));
        long left = (d.zones - 1) * d.servers * need.workers;
        Result m = new Result();
        m.paid = new Frac(1).minus(failed);
        m.waitMs = copy + d.tries * d.timeoutMs + (d.tries - 1) * need.gap_ms;
        m.bankCalls = calls.times(need.payments);
        if (left > 0) m.workerBusy = busy.over(left);
        m.cost = d.zones * (need.zone_price + d.servers * need.server_price);
        return m;
    }

    private static boolean inside(long x, long low, long high) { return low <= x && x <= high; }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!inside(d.zones, 1, 4) || !inside(d.servers, 1, 100) || !inside(d.timeoutMs, 100, 5000) || !inside(d.tries, 1, 5) || d.timeoutMs % 100 != 0) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("paid", new Frac(need.paid_of_10000, 10000).atMost(m.paid));
        out.put("wait", m.waitMs <= need.wait_ms);
        out.put("bank", m.bankCalls.atMost(need.bank_calls));
        out.put("workers", m.workerBusy != null && m.workerBusy.atMost(new Frac(70, 100)));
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
        n.payments = j.num("payments");
        n.copy_ms = j.num("copy_ms");
        n.gap_ms = j.num("gap_ms");
        n.wait_ms = j.num("wait_ms");
        n.paid_of_10000 = j.num("paid_of_10000");
        n.bank_calls = j.num("bank_calls");
        n.workers = j.num("workers");
        n.server_price = j.num("server_price");
        n.zone_price = j.num("zone_price");
        n.budget = j.num("budget");
        n.answers = j.list("answers").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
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
            System.out.println("{\"zones\": " + d.zones + ", \"servers\": " + d.servers + ", \"timeout_ms\": " + d.timeoutMs + ", \"tries\": " + d.tries + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
