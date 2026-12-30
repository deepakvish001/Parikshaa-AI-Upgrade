import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the library must carry. Every name is the one in the statement. */
class Need {
    long searches, opens, server_rps, books, book_mb, disk_gb, link_mbps, server_price, gb_price, file_price, budget;
    long[][] hits; // rows of gb, percent
}

class Design {
    final long servers, cacheGb, fileServers;

    Design(long servers, long cacheGb, long fileServers) {
        this.servers = servers;
        this.cacheGb = cacheGb;
        this.fileServers = fileServers;
    }
}

class Planner {
    private static long up(long a, long b) { return (a + b - 1) / b; }

    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long servers = 1 + up((need.searches + need.opens) * 100, 75 * need.server_rps);
        long forDisk = up(2 * need.books * need.book_mb, need.disk_gb * 1000);
        Design best = null;
        long price = need.budget + 1;
        for (long[] row : need.hits) {
            long gb = row[0], percent = row[1];
            long megabits = need.opens * (100 - percent) * need.book_mb * 8; // times 100
            long files = Math.max(forDisk, 1 + up(megabits, 70 * need.link_mbps));
            if (servers > 100 || files > 200) continue;
            Design design = new Design(servers, gb, files);
            long cost = Simulator.simulate(need, design).cost;
            if (cost < price) {
                price = cost;
                best = design;
            }
        }
        return best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    Frac serverBusy, linkBusy; // null when nobody is left
    Frac diskBusy;
    long cost;
}

class Simulator {
    /** The peak, with one app server and one file server down. The numbers are exact fractions. */
    static Result simulate(Need need, Design d) {
        long hit = 0;
        for (long[] row : need.hits) if (row[0] <= d.cacheGb) hit = Math.max(hit, row[1]);
        Frac mbps = new Frac(need.opens * (100 - hit) * need.book_mb * 8, 100);
        Result m = new Result();
        if (d.servers > 1) m.serverBusy = new Frac(need.searches + need.opens, (d.servers - 1) * need.server_rps);
        if (d.fileServers > 1) m.linkBusy = mbps.over((d.fileServers - 1) * need.link_mbps);
        m.diskBusy = new Frac(2 * need.books * need.book_mb, d.fileServers * need.disk_gb * 1000);
        m.cost = d.servers * (need.server_price + d.cacheGb * need.gb_price) + d.fileServers * need.file_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.servers < 1 || d.servers > 100 || d.cacheGb < 0 || d.cacheGb > 256 || d.fileServers < 1 || d.fileServers > 200) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("servers", m.serverBusy != null && m.serverBusy.atMost(new Frac(75, 100)));
        out.put("disk", m.diskBusy.atMost(1));
        out.put("network", m.linkBusy != null && m.linkBusy.atMost(new Frac(70, 100)));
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
        n.searches = j.num("searches");
        n.opens = j.num("opens");
        n.server_rps = j.num("server_rps");
        n.books = j.num("books");
        n.book_mb = j.num("book_mb");
        n.disk_gb = j.num("disk_gb");
        n.link_mbps = j.num("link_mbps");
        n.server_price = j.num("server_price");
        n.gb_price = j.num("gb_price");
        n.file_price = j.num("file_price");
        n.budget = j.num("budget");
        n.hits = j.list("hits").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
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
            System.out.println("{\"servers\": " + d.servers + ", \"cache_gb\": " + d.cacheGb + ", \"file_servers\": " + d.fileServers + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
