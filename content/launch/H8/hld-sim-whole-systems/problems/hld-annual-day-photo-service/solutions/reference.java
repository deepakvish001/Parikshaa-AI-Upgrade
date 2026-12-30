import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the service must carry. Every name is the one in the statement. */
class Need {
    long[] uploads, views;
    long[][] table; // rows of store_kb, view_kb
    long copies_hour, wait_hours, cdn_percent, origin_gb, fast_percent;
    long resizer_price, hot_price, cold_price, cdn_price, fetch_price, budget;
}

class Design {
    final long resizers;
    final int sizes, hotDays, cdnDays;

    Design(long resizers, int sizes, int hotDays, int cdnDays) {
        this.resizers = resizers;
        this.sizes = sizes;
        this.hotDays = hotDays;
        this.cdnDays = cdnDays;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        int days = need.views.length;
        long photos = Arrays.stream(need.uploads).sum(), allViews = 1000 * Arrays.stream(need.views).sum();
        Design best = null;
        long price = Long.MAX_VALUE; // paise, times a million
        for (int sizes = 1; sizes <= 4; sizes++) {
            if (!keepsUp(need, 300, sizes)) continue;
            long low = 1, high = 300;
            while (low < high) {
                long mid = (low + high) / 2;
                if (keepsUp(need, mid, sizes)) high = mid;
                else low = mid + 1;
            }
            long storeKb = need.table[sizes - 1][0], viewKb = need.table[sizes - 1][1];
            for (int cdn = 0; cdn <= days; cdn++) {
                long[] rest = new long[days]; // the views of each day that go to the store
                for (int d = 0; d < days; d++) rest[d] = need.views[d] * 10 * (d < cdn ? 100 - need.cdn_percent : 100);
                if (Arrays.stream(rest).max().getAsLong() * viewKb > need.origin_gb * 1_000_000) continue;
                long byCdn = allViews - Arrays.stream(rest).sum();
                for (int hot = 0; hot <= days; hot++) {
                    long cold = Arrays.stream(rest, hot, days).sum();
                    if ((allViews - cold) * 100 < need.fast_percent * allViews) continue;
                    long cost = low * need.resizer_price * 1_000_000;
                    cost += photos * storeKb * (hot * need.hot_price + (days - hot) * need.cold_price);
                    cost += byCdn * viewKb * need.cdn_price + cold * viewKb * need.fetch_price;
                    if (cost < price) {
                        price = cost;
                        best = new Design(low, sizes, hot, cdn);
                    }
                }
            }
        }
        return price > need.budget * 1_000_000 ? null : best;
    }

    private static boolean keepsUp(Need need, long resizers, int sizes) {
        long speed = resizers * need.copies_hour, waiting = 0;
        for (long photos : need.uploads) {
            waiting = Math.max(0, waiting + photos * sizes - speed);
            if (waiting > need.wait_hours * speed) return false;
        }
        return true;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long mostWaiting, fastViews, views;
    Frac originGb, cost;
}

class Simulator {
    /** The queue hour by hour, then the views day by day. Whole KB inside, exact GB and paise outside. */
    static Result simulate(Need need, Design design) {
        int days = need.views.length, hot = Math.min(design.hotDays, days), cdn = Math.min(design.cdnDays, days);
        long storeKb = need.table[design.sizes - 1][0], viewKb = need.table[design.sizes - 1][1];
        long speed = design.resizers * need.copies_hour, waiting = 0, allPhotos = 0;
        Result m = new Result();
        for (long photos : need.uploads) {
            waiting = Math.max(0, waiting + photos * design.sizes - speed);
            m.mostWaiting = Math.max(m.mostWaiting, waiting);
            allPhotos += photos;
        }
        long byCdn = 0, byHot = 0, byCold = 0, mostOrigin = 0; // views
        for (int d = 0; d < days; d++) {
            long edge = d < cdn ? need.views[d] * 10 * need.cdn_percent : 0, rest = need.views[d] * 1000 - edge;
            byCdn += edge;
            if (d < hot) byHot += rest;
            else byCold += rest;
            mostOrigin = Math.max(mostOrigin, rest);
        }
        long kbDays = allPhotos * storeKb * (hot * need.hot_price + (days - hot) * need.cold_price);
        long traffic = byCdn * viewKb * need.cdn_price + byCold * viewKb * need.fetch_price;
        m.originGb = new Frac(mostOrigin * viewKb, 1_000_000);
        m.fastViews = byCdn + byHot;
        m.views = byCdn + byHot + byCold;
        m.cost = new Frac(kbDays + traffic, 1_000_000).plus(design.resizers * need.resizer_price);
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!inside(d.resizers, 1, 300) || !inside(d.sizes, 1, 4) || !inside(d.hotDays, 0, 14) || !inside(d.cdnDays, 0, 14)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("queue", m.mostWaiting <= need.wait_hours * d.resizers * need.copies_hour);
        out.put("origin", m.originGb.atMost(need.origin_gb));
        out.put("fast", m.fastViews * 100 >= need.fast_percent * m.views);
        out.put("cost", m.cost.atMost(need.budget));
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
    static long[] row(Json list) { return list.list().stream().mapToLong(Json::num).toArray(); }

    static Need read(Json j) {
        Need n = new Need();
        n.uploads = row(j.get("uploads"));
        n.views = row(j.get("views"));
        n.table = j.list("table").stream().map(Main::row).toArray(long[][]::new);
        n.copies_hour = j.num("copies_hour");
        n.wait_hours = j.num("wait_hours");
        n.cdn_percent = j.num("cdn_percent");
        n.origin_gb = j.num("origin_gb");
        n.fast_percent = j.num("fast_percent");
        n.resizer_price = j.num("resizer_price");
        n.hot_price = j.num("hot_price");
        n.cold_price = j.num("cold_price");
        n.cdn_price = j.num("cdn_price");
        n.fetch_price = j.num("fetch_price");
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
            System.out.println("{\"resizers\": " + d.resizers + ", \"sizes\": " + d.sizes
                + ", \"hot_days\": " + d.hotDays + ", \"cdn_days\": " + d.cdnDays + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
