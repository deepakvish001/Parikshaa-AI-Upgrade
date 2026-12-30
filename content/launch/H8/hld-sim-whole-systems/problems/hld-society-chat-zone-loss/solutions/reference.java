import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the service must carry. Every name is the one in the statement. */
class Need {
    long online, messages, back_s, history, store_ops, safe, zone_price, store_price, copy_price, budget;
    long[][] kinds; // rows of people, joins, price
}

class Design {
    final long zones;
    final int kind;
    final long servers, stores, copies;

    Design(long zones, int kind, long servers, long stores, long copies) {
        this.zones = zones;
        this.kind = kind;
        this.servers = servers;
        this.stores = stores;
        this.copies = copies;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long copies = need.safe + 1;
        Design best = null;
        long price = Long.MAX_VALUE;
        for (long zones = Math.max(2, copies); zones <= 5; zones++) {
            long left = zones - 1;
            for (int kind = 0; kind < need.kinds.length; kind++) {
                long people = need.kinds[kind][0], joins = need.kinds[kind][1];
                long servers = Math.max(up(need.online, left * people), up(need.online, zones * left * joins * need.back_s));
                long requests = need.messages * Math.min(copies, left) + left * servers * joins * need.history;
                long stores = Math.max(1, up(requests * 100, 80 * left * need.store_ops));
                if (servers > 100 || stores > 100) continue;
                Design design = new Design(zones, kind, servers, stores, copies);
                long cost = Simulator.simulate(need, design).cost;
                if (cost < price) {
                    price = cost;
                    best = design;
                }
            }
        }
        return price > need.budget ? null : best;
    }

    /** a / b, rounded up. */
    private static long up(long a, long b) { return (a + b - 1) / b; }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long roomFor, copiesLeft, cost;
    Frac backAfter, storeBusy;
}

class Simulator {
    /** The peak just after one zone has died. The numbers are exact. */
    static Result simulate(Need need, Design d) {
        long people = need.kinds[d.kind][0], joins = need.kinds[d.kind][1], price = need.kinds[d.kind][2];
        long left = d.zones - 1;
        long storm = left * d.servers * joins; // people let in each second
        long requests = need.messages * Math.min(d.copies, left) + storm * need.history;
        Result m = new Result();
        m.roomFor = left * d.servers * people;
        m.backAfter = new Frac(need.online, d.zones * storm);
        m.storeBusy = new Frac(requests, left * d.stores * need.store_ops);
        m.copiesLeft = d.copies - 1;
        m.cost = d.zones * (need.zone_price + d.servers * price + d.stores * need.store_price) + d.copies * need.copy_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!inside(d.zones, 2, 5) || !inside(d.kind, 0, 2) || !inside(d.servers, 1, 100) || !inside(d.stores, 1, 100) || !inside(d.copies, 1, 5)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("room", m.roomFor >= need.online);
        out.put("back", m.backAfter.atMost(need.back_s));
        out.put("store", m.storeBusy.atMost(new Frac(80, 100)));
        out.put("safe", d.copies <= d.zones && m.copiesLeft >= need.safe);
        out.put("cost", m.cost <= need.budget);
        return out;
    }

    private static boolean inside(long x, long low, long high) { return low <= x && x <= high; }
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
        n.online = j.num("online");
        n.messages = j.num("messages");
        n.back_s = j.num("back_s");
        n.history = j.num("history");
        n.store_ops = j.num("store_ops");
        n.safe = j.num("safe");
        n.zone_price = j.num("zone_price");
        n.store_price = j.num("store_price");
        n.copy_price = j.num("copy_price");
        n.budget = j.num("budget");
        n.kinds = j.list("kinds").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num(), r.at(2).num()}).toArray(long[][]::new);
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
            System.out.println("{\"zones\": " + d.zones + ", \"kind\": " + d.kind + ", \"servers\": " + d.servers
                + ", \"stores\": " + d.stores + ", \"copies\": " + d.copies + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
