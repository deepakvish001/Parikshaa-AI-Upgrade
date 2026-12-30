import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the service must carry. Every name is the one in the statement. */
class Need {
    long server_units, miss_units, shard_rps, shard_gb, link_bytes, keep_days, server_price, gb_price, shard_price, budget;
    long[][] day; // rows of hours, reads, writes
    long[][] hits; // rows of gb, percent
}

class Design {
    final long servers, cacheGb, shards;

    Design(long servers, long cacheGb, long shards) {
        this.servers = servers;
        this.cacheGb = cacheGb;
        this.shards = shards;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long links = 0;
        for (long[] part : need.day) links += part[0] * 3600 * part[2];
        long disk = up(links * need.keep_days * need.link_bytes * 100, 75 * need.shard_gb * 1_000_000_000);
        Design best = null;
        long price = Long.MAX_VALUE;
        for (long[] row : need.hits) {
            long units = 0, requests = 0; // of the worst part, both in hundredths, so that they stay whole
            for (long[] part : need.day) {
                long toShards = part[1] * (100 - row[1]) + 100 * part[2];
                requests = Math.max(requests, toShards);
                units = Math.max(units, part[1] * row[1] + toShards * need.miss_units);
            }
            long servers = Math.max(1, up(units, 70 * need.server_units));
            long shards = Math.max(1, Math.max(disk, up(requests, 80 * need.shard_rps)));
            if (servers > 200 || shards > 64) continue;
            long cost = servers * need.server_price + row[0] * need.gb_price + shards * need.shard_price;
            if (cost < price) {
                price = cost;
                best = new Design(servers, row[0], shards);
            }
        }
        return price > need.budget ? null : best;
    }

    /** a / b, rounded up. */
    private static long up(long a, long b) { return (a + b - 1) / b; }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac serverBusy = new Frac(0), shardBusy = new Frac(0), diskFull;
    long cost;
}

class Simulator {
    /** How busy each part is at its worst over the day, as exact fractions. */
    static Result simulate(Need need, Design d) {
        long hit = 0, links = 0; // links: the new ones of one day
        for (long[] row : need.hits) if (row[0] <= d.cacheGb) hit = Math.max(hit, row[1]);
        Result m = new Result();
        for (long[] part : need.day) {
            long hours = part[0], reads = part[1], writes = part[2];
            Frac hits = new Frac(reads * hit, 100);
            Frac requests = new Frac(reads + writes).minus(hits);
            Frac units = hits.plus(requests.times(need.miss_units));
            m.serverBusy = max(m.serverBusy, units.over(d.servers * need.server_units));
            m.shardBusy = max(m.shardBusy, requests.over(d.shards * need.shard_rps));
            links += hours * 3600 * writes;
        }
        m.diskFull = new Frac(links * need.keep_days * need.link_bytes, d.shards * need.shard_gb * 1_000_000_000);
        m.cost = d.servers * need.server_price + d.cacheGb * need.gb_price + d.shards * need.shard_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.servers < 1 || d.servers > 200 || d.cacheGb < 0 || d.cacheGb > 256 || d.shards < 1 || d.shards > 64) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("servers", m.serverBusy.atMost(new Frac(70, 100)));
        out.put("shards", m.shardBusy.atMost(new Frac(80, 100)));
        out.put("disk", m.diskFull.atMost(new Frac(75, 100)));
        out.put("cost", m.cost <= need.budget);
        return out;
    }

    private static Frac max(Frac a, Frac b) { return a.atMost(b) ? b : a; }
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
    static long[][] rows(Json list) {
        return list.list().stream().map(r -> r.list().stream().mapToLong(Json::num).toArray()).toArray(long[][]::new);
    }

    static Need read(Json j) {
        Need n = new Need();
        n.server_units = j.num("server_units");
        n.miss_units = j.num("miss_units");
        n.shard_rps = j.num("shard_rps");
        n.shard_gb = j.num("shard_gb");
        n.link_bytes = j.num("link_bytes");
        n.keep_days = j.num("keep_days");
        n.server_price = j.num("server_price");
        n.gb_price = j.num("gb_price");
        n.shard_price = j.num("shard_price");
        n.budget = j.num("budget");
        n.day = rows(j.get("day"));
        n.hits = rows(j.get("hits"));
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
            System.out.println("{\"servers\": " + d.servers + ", \"cache_gb\": " + d.cacheGb + ", \"shards\": " + d.shards + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
