import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the photo store must carry. Every name is the one in the statement. */
class Need {
    long gb_day, keep_days, hot_room, hot_percent, limit_ms, warm_min, budget;
    long[][] reads; // rows of age, count
    long[] read_ms, price, fee; // hot, warm, cold
}

class Design {
    final long hotDays, warmDays;

    Design(long hotDays, long warmDays) {
        this.hotDays = hotDays;
        this.warmDays = warmDays;
    }
}

class Planner {
    /** The design to use, or null when no design holds every need. */
    static Design plan(Need need) {
        int keep = (int) need.keep_days;
        long[] below = new long[keep + 1]; // below[a]: reads a day of all ages under a
        for (int age = 0; age < keep; age++) {
            long count = 0;
            for (long[] row : need.reads) if (row[0] <= age) count = row[1];
            below[age + 1] = below[age] + count;
        }
        long total = below[keep];
        long[] ms = need.read_ms, price = need.price, fee = need.fee;
        Design best = null;
        long cheapest = Long.MAX_VALUE;
        for (int hot = 0; hot <= keep && hot * need.gb_day <= need.hot_room; hot++) {
            long inHot = below[hot];
            if (inHot * 100 < need.hot_percent * total) continue;
            for (int warm = 0; hot + warm <= keep; warm++) {
                long inWarm = below[hot + warm] - inHot;
                long inCold = total - below[hot + warm];
                if (inHot * ms[0] + inWarm * ms[1] + inCold * ms[2] > need.limit_ms * total) continue;
                long billed = warm == 0 ? 0 : Math.max(warm, need.warm_min);
                long storage = need.gb_day * (hot * price[0] + billed * price[1] + (keep - hot - warm) * price[2]);
                long cost = storage + 30 * (inHot * fee[0] + inWarm * fee[1] + inCold * fee[2]);
                if (cost < cheapest) {
                    cheapest = cost;
                    best = new Design(hot, warm);
                }
            }
        }
        return cheapest > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long hotGb;
    Frac hotShare, meanMs;
    long cost;
}

class Simulator {
    /** One normal day: which age lies where, who reads it, and the bill of a month. */
    static Result simulate(Need need, Design design) {
        long[] days = new long[3], reads = new long[3]; // hot, warm, cold
        for (int age = 0; age < need.keep_days; age++) {
            int tier = age < design.hotDays ? 0 : age < design.hotDays + design.warmDays ? 1 : 2;
            long count = 0;
            for (long[] row : need.reads) if (row[0] <= age) count = row[1];
            days[tier]++;
            reads[tier] += count;
        }
        long[] billed = {days[0], days[1] > 0 ? Math.max(days[1], need.warm_min) : 0, days[2]};
        long all = 0, ms = 0;
        Result m = new Result();
        for (int tier = 0; tier < 3; tier++) {
            all += reads[tier];
            ms += reads[tier] * need.read_ms[tier];
            m.cost += need.gb_day * billed[tier] * need.price[tier] + 30 * reads[tier] * need.fee[tier];
        }
        m.hotGb = need.gb_day * days[0];
        m.hotShare = new Frac(reads[0], all);
        m.meanMs = new Frac(ms, all);
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.hotDays < 0 || d.hotDays > 180 || d.warmDays < 0 || d.warmDays > 180) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("room", m.hotGb <= need.hot_room);
        out.put("hot_reads", new Frac(need.hot_percent, 100).atMost(m.hotShare));
        out.put("read_time", m.meanMs.atMost(need.limit_ms));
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
        n.gb_day = j.num("gb_day");
        n.keep_days = j.num("keep_days");
        n.hot_room = j.num("hot_room");
        n.hot_percent = j.num("hot_percent");
        n.limit_ms = j.num("limit_ms");
        n.warm_min = j.num("warm_min");
        n.budget = j.num("budget");
        n.reads = j.list("reads").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
        n.read_ms = j.list("read_ms").stream().mapToLong(Json::num).toArray();
        n.price = j.list("price").stream().mapToLong(Json::num).toArray();
        n.fee = j.list("fee").stream().mapToLong(Json::num).toArray();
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
            System.out.println("{\"hot_days\": " + d.hotDays + ", \"warm_days\": " + d.warmDays + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
