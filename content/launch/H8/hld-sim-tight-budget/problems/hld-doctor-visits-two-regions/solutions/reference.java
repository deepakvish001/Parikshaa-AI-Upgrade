import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** Every name is the one in the statement. */
class Group {
    long visits, limit_ms;
    long north, south, edge; // round trips in ms
}

class Need {
    Group[] groups;
    long calls, files, server_rps, work_ms, file_trips, call_trips, home_trips, between_ms;
    long server_price, region_price, cdn_price, budget;
}

class Design {
    final int home, cdn;
    final long north, south; // servers
    final int[] sent; // group_1, group_2, group_3: the region of each group

    Design(int home, int cdn, long north, long south, int[] sent) {
        this.home = home;
        this.cdn = cdn;
        this.north = north;
        this.south = south;
        this.sent = sent;
    }
}

class Planner {
    /** The fewest servers with which this region serves the groups sent to it in time, or null when no number does. */
    static Long serversFor(Need need, int home, int cdn, int region, int[] sent) {
        long load = 0;
        Frac most = new Frac(70, 100);
        for (int i = 0; i < 3; i++) {
            if (sent[i] != region) continue;
            Group g = need.groups[i];
            load += g.visits * (need.calls + (cdn == 1 ? 0 : need.files));
            long trip = region == 1 ? g.south : g.north;
            long left = g.limit_ms - need.call_trips * trip - need.file_trips * (cdn == 1 ? g.edge : trip);
            if (region != home) left -= need.home_trips * need.between_ms;
            if (left <= need.work_ms) return null;
            Frac busy = new Frac(left - need.work_ms, left);
            if (busy.atMost(most)) most = busy;
        }
        long count = new Frac(load).over(most.times(need.server_rps)).up();
        return count <= 100 ? count : null;
    }

    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        long price = Long.MAX_VALUE;
        for (int bits = 0; bits < 32; bits++) {
            int home = bits & 1, cdn = bits >> 1 & 1;
            int[] sent = {bits >> 2 & 1, bits >> 3 & 1, bits >> 4 & 1};
            Long north = serversFor(need, home, cdn, 0, sent), south = serversFor(need, home, cdn, 1, sent);
            if (north == null || south == null) continue;
            Design design = new Design(home, cdn, north, south, sent);
            long cost = Simulator.simulate(need, design).cost;
            if (cost < price) {
                price = cost;
                best = design;
            }
        }
        return price <= need.budget ? best : null;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac[] busy = new Frac[2]; // of each region
    Frac[] times = new Frac[3]; // of a visit of each group; null: not served
    long cost;
}

class Simulator {
    /** How busy each region is, the time of a visit of each group and the cost. */
    static Result simulate(Need need, Design d) {
        long[] servers = {d.north, d.south};
        long aVisit = need.calls + (d.cdn == 1 ? 0 : need.files);
        Result m = new Result();
        for (int region = 0; region < 2; region++) {
            long load = 0, room = servers[region] * need.server_rps;
            for (int i = 0; i < 3; i++) if (d.sent[i] == region) load += need.groups[i].visits * aVisit;
            m.busy[region] = room > 0 ? new Frac(load, room) : new Frac(load > 0 ? 1 : 0);
            m.cost += servers[region] * need.server_price;
            if (servers[region] > 0 || d.home == region) m.cost += need.region_price;
        }
        m.cost += d.cdn * need.cdn_price;
        for (int i = 0; i < 3; i++) {
            Group g = need.groups[i];
            Frac busy = m.busy[d.sent[i]];
            if (!busy.below(1)) continue;
            long trip = d.sent[i] == 1 ? g.south : g.north;
            long trips = need.file_trips * (d.cdn == 1 ? g.edge : trip) + need.call_trips * trip;
            if (d.sent[i] != d.home) trips += need.home_trips * need.between_ms;
            m.times[i] = new Frac(need.work_ms).over(new Frac(1).minus(busy)).plus(trips);
        }
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        boolean isDesign = inside(d.home, 1) && inside(d.cdn, 1) && inside(d.north, 100) && inside(d.south, 100) && d.sent.length == 3;
        for (int region : d.sent) isDesign = isDesign && inside(region, 1);
        if (!isDesign) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        for (int i = 0; i < 3; i++) out.put("group_" + (i + 1), m.times[i] != null && m.times[i].atMost(need.groups[i].limit_ms));
        out.put("busy", m.busy[0].atMost(new Frac(70, 100)) && m.busy[1].atMost(new Frac(70, 100)));
        out.put("cost", m.cost <= need.budget);
        return out;
    }

    private static boolean inside(long x, long high) { return 0 <= x && x <= high; }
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
    static Group group(Json j) {
        Group g = new Group();
        g.visits = j.num("visits");
        g.limit_ms = j.num("limit_ms");
        g.north = j.num("north");
        g.south = j.num("south");
        g.edge = j.num("edge");
        return g;
    }

    static Need read(Json j) {
        Need n = new Need();
        n.groups = j.list("groups").stream().map(Main::group).toArray(Group[]::new);
        n.calls = j.num("calls");
        n.files = j.num("files");
        n.server_rps = j.num("server_rps");
        n.work_ms = j.num("work_ms");
        n.file_trips = j.num("file_trips");
        n.call_trips = j.num("call_trips");
        n.home_trips = j.num("home_trips");
        n.between_ms = j.num("between_ms");
        n.server_price = j.num("server_price");
        n.region_price = j.num("region_price");
        n.cdn_price = j.num("cdn_price");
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
            System.out.println("{\"home\": " + d.home + ", \"cdn\": " + d.cdn + ", \"north\": " + d.north + ", \"south\": " + d.south
                + ", \"group_1\": " + d.sent[0] + ", \"group_2\": " + d.sent[1] + ", \"group_3\": " + d.sent[2] + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
