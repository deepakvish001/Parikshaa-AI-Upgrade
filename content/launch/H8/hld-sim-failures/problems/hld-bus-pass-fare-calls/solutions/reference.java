import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the site must carry. Every name is the one in the statement. */
class Need {
    long renewals, wait_s, office_rps, worker_price, budget;
    Map<String, long[][]> answers; // for "calm" and "slow": rows of seconds, percent
    Map<String, Long> success; // for "calm" and "slow": a percent
}

class Design {
    final long timeoutS, tries, workers;

    Design(long timeoutS, long tries, long workers) {
        this.timeoutS = timeoutS;
        this.tries = tries;
        this.workers = workers;
    }
}

class Planner {
    /** The design to use, or null when no design holds every need. */
    static Design plan(Need need) {
        SortedSet<Long> timeouts = new TreeSet<>();
        for (long[][] rows : need.answers.values()) for (long[] row : rows) timeouts.add(row[0]);
        Design best = null;
        for (long timeout : timeouts) {
            for (int tries = 1; tries <= 6; tries++) {
                long workers = 1;
                for (Hour hour : Simulator.simulate(need, new Design(timeout, tries, 1)).hours.values())
                    workers = Math.max(workers, hour.busy.times(100).over(80).up());
                if (workers > 5000 || (best != null && workers >= best.workers)) continue;
                Design design = new Design(timeout, tries, workers);
                Map<String, Boolean> held = Simulator.report(need, design);
                if (held.get("success") && held.get("wait") && held.get("office")) best = design;
            }
        }
        return best == null || best.workers * need.worker_price > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Hour {
    Frac success, office, busy; // the chance of a renewal, calls a second, busy workers
}

class Result {
    final Map<String, Hour> hours = new LinkedHashMap<>(); // "calm" and "slow"
    long wait, cost;
}

class Simulator {
    /** Both hours with this design. Every value is an exact fraction. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        for (String name : need.answers.keySet()) {
            long answered = 0, spent = 0; // out of 100 calls: the answers in time, and the seconds they took
            for (long[] row : need.answers.get(name)) {
                if (row[0] > design.timeoutS) continue;
                answered += row[1];
                spent += row[0] * row[1];
            }
            Frac fail = new Frac(100 - answered, 100);
            Frac held = fail.times(design.timeoutS).plus(new Frac(spent, 100));
            Frac calls = new Frac(0), allFail = new Frac(1); // the mean number of tries of one renewal
            for (int i = 0; i < design.tries; i++) {
                calls = calls.plus(allFail);
                allFail = allFail.times(fail);
            }
            Hour hour = new Hour();
            hour.success = new Frac(1).minus(allFail);
            hour.office = calls.times(need.renewals);
            hour.busy = hour.office.times(held);
            m.hours.put(name, hour);
        }
        m.wait = design.tries * design.timeoutS;
        m.cost = design.workers * need.worker_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.timeoutS < 1 || d.timeoutS > 60 || d.tries < 1 || d.tries > 6 || d.workers < 1 || d.workers > 5000) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        Collection<Hour> hours = m.hours.values();
        out.put("success", m.hours.keySet().stream().allMatch(h -> new Frac(need.success.get(h), 100).atMost(m.hours.get(h).success)));
        out.put("wait", m.wait <= need.wait_s);
        out.put("office", hours.stream().allMatch(h -> h.office.atMost(need.office_rps)));
        out.put("workers", hours.stream().allMatch(h -> h.busy.atMost(new Frac(80 * d.workers, 100))));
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
        n.renewals = j.num("renewals");
        n.wait_s = j.num("wait_s");
        n.office_rps = j.num("office_rps");
        n.worker_price = j.num("worker_price");
        n.budget = j.num("budget");
        n.answers = new LinkedHashMap<>();
        n.success = new LinkedHashMap<>();
        for (String hour : List.of("calm", "slow")) {
            n.answers.put(hour, j.get("answers").list(hour).stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new));
            n.success.put(hour, j.get("success").num(hour));
        }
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
            System.out.println("{\"timeout_s\": " + d.timeoutS + ", \"tries\": " + d.tries + ", \"workers\": " + d.workers + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
