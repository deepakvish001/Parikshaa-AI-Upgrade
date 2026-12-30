import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** The library today and its limits. Every name is the one in the statement. */
class Need {
    long listeners, kbps, sitting_s, server_rps, save_rps, file_mbps, line_kbps, near_ms, far_ms, start_ms;
    long server_price, shard_price, file_price, gb_price, fixed, bill;
    long[][] hits; // rows of gb, percent
    Design today;
}

class Design {
    final long chunkS, edgeGb, servers, shards, fileServers;

    Design(long chunkS, long edgeGb, long servers, long shards, long fileServers) {
        this.chunkS = chunkS;
        this.edgeGb = edgeGb;
        this.servers = servers;
        this.shards = shards;
        this.fileServers = fileServers;
    }
}

class Planner {
    private static long up(long a, long b) { return (a + b - 1) / b; }

    /** The new design, or null when no design holds every need. */
    static Design redesign(Need need) {
        long listeners = 5 * need.listeners;
        Design best = null;
        long price = 2 * need.bill + 1;
        for (long chunk = 2; chunk <= 30; chunk++) {
            long servers = up(listeners * 100, chunk * 70 * need.server_rps);
            long shards = up(listeners * 100, chunk * 70 * need.save_rps);
            for (long[] row : need.hits) {
                long gb = row[0], percent = row[1];
                long wait = percent * need.near_ms + (100 - percent) * need.far_ms;
                if (1000 * chunk * need.kbps * 100 > (100 * need.start_ms - wait) * need.line_kbps) continue;
                long kilobits = listeners * need.kbps * (2 * need.sitting_s + chunk) * (100 - percent);
                long files = up(kilobits, 2 * need.sitting_s * 1000 * 80 * need.file_mbps);
                if (servers > 500 || shards > 200 || files > 500) continue;
                Design design = new Design(chunk, gb, servers, shards, files);
                long cost = Simulator.simulate(need, design).cost;
                if (cost < price) {
                    price = cost;
                    best = design;
                }
            }
        }
        return best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac serverBusy, shardBusy, fileBusy, startMs;
    long cost;
}

class Simulator {
    /** The library after the growth. The numbers are exact fractions. */
    static Result simulate(Need need, Design design) {
        long listeners = 5 * need.listeners, hit = 0;
        for (long[] row : need.hits) if (row[0] <= design.edgeGb) hit = Math.max(hit, row[1]);
        Frac requests = new Frac(listeners, design.chunkS);
        Frac mbps = new Frac(listeners * need.kbps, 1000).times(new Frac(design.chunkS, 2 * need.sitting_s).plus(1));
        Frac wait = new Frac(hit * need.near_ms + (100 - hit) * need.far_ms, 100);
        Result m = new Result();
        m.serverBusy = requests.over(design.servers * need.server_rps);
        m.shardBusy = requests.over(design.shards * need.save_rps);
        m.fileBusy = mbps.times(new Frac(100 - hit, 100)).over(design.fileServers * need.file_mbps);
        m.startMs = wait.plus(new Frac(1000 * design.chunkS * need.kbps, need.line_kbps));
        m.cost = need.fixed + design.edgeGb * need.gb_price + design.servers * need.server_price
            + design.shards * need.shard_price + design.fileServers * need.file_price;
        return m;
    }

    private static boolean inside(long x, long low, long high) { return low <= x && x <= high; }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!inside(d.chunkS, 2, 30) || !inside(d.edgeGb, 0, 1000) || !inside(d.servers, 1, 500) || !inside(d.shards, 1, 200) || !inside(d.fileServers, 1, 500)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("servers", m.serverBusy.atMost(new Frac(70, 100)));
        out.put("shards", m.shardBusy.atMost(new Frac(70, 100)));
        out.put("files", m.fileBusy.atMost(new Frac(80, 100)));
        out.put("start", m.startMs.atMost(need.start_ms));
        out.put("cost", m.cost <= 2 * need.bill);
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
        n.listeners = j.num("listeners");
        n.kbps = j.num("kbps");
        n.sitting_s = j.num("sitting_s");
        n.server_rps = j.num("server_rps");
        n.save_rps = j.num("save_rps");
        n.file_mbps = j.num("file_mbps");
        n.line_kbps = j.num("line_kbps");
        n.near_ms = j.num("near_ms");
        n.far_ms = j.num("far_ms");
        n.start_ms = j.num("start_ms");
        n.server_price = j.num("server_price");
        n.shard_price = j.num("shard_price");
        n.file_price = j.num("file_price");
        n.gb_price = j.num("gb_price");
        n.fixed = j.num("fixed");
        n.bill = j.num("bill");
        n.hits = j.list("hits").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
        Json t = j.get("today");
        n.today = new Design(t.num("chunk_s"), t.num("edge_gb"), t.num("servers"), t.num("shards"), t.num("file_servers"));
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            Design d = Planner.redesign(need);
            if (d == null) {
                System.out.println("null\nno design");
                continue;
            }
            System.out.println("{\"chunk_s\": " + d.chunkS + ", \"edge_gb\": " + d.edgeGb + ", \"servers\": " + d.servers
                + ", \"shards\": " + d.shards + ", \"file_servers\": " + d.fileServers + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
