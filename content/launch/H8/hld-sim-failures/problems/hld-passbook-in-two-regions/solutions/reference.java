import java.io.*;
import java.math.BigInteger;
import java.util.*;

/** What the passbook must survive. Every name is the one in the statement. */
class Need {
    long servers, start_min, load_min, replay, send_min, own_ms, trip_ms, limit_ms;
    long server_price, ship_price, snap_price, sync_price, budget;
    List<Disaster> disasters;
}

class Disaster {
    String kind; // "region", "garbled" or "link"
    long minutes, loss_min, back_min;
}

class Design {
    final long standby, sync, shipMin, snapH;

    Design(long standby, long sync, long shipMin, long snapH) {
        this.standby = standby;
        this.sync = sync;
        this.shipMin = shipMin;
        this.snapH = snapH;
    }
}

class Planner {
    /** The second region, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        Frac lowest = null;
        for (long sync = 0; sync <= 1; sync++) {
            for (long standby = 0; standby <= 12; standby++) {
                long ship = 60, snap = 48; // as rarely as the disasters allow
                for (Disaster d : need.disasters) {
                    if (d.kind.equals("garbled")) snap = Math.min(snap, (d.loss_min - d.minutes) / 60);
                    if (!d.kind.equals("region")) continue;
                    long rest = d.back_min - d.minutes - Math.max(0, need.servers - standby) * need.start_min;
                    if (sync == 0) ship = Math.min(ship, d.loss_min - need.send_min);
                    if (standby == 0) snap = Math.min(snap, (rest - need.load_min) * need.replay / 60);
                    else if (sync == 0) ship = Math.min(ship, rest * need.replay);
                }
                if (ship < 1 || snap < 1) continue;
                Design design = new Design(standby, sync, ship, snap);
                Map<String, Boolean> held = Simulator.report(need, design);
                if (!held.get("loss") || !held.get("back") || !held.get("entry")) continue;
                Frac cost = Simulator.simulate(need, design).cost;
                if (lowest == null || cost.compareTo(lowest) < 0) {
                    lowest = cost;
                    best = design;
                }
            }
        }
        return best == null || !lowest.atMost(need.budget) ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    final List<Long> loss = new ArrayList<>(); // of each disaster, in minutes
    final List<Frac> back = new ArrayList<>();
    long entryMs;
    Frac cost;
}

class Simulator {
    /** What each disaster of the list does to the passbook with this design, in minutes. */
    static Result simulate(Need need, Design design) {
        boolean sync = design.sync == 1;
        long gap = 60 * design.snapH;
        Result m = new Result();
        for (Disaster d : need.disasters) {
            if (d.kind.equals("region")) {
                long missing = Math.max(0, need.servers - design.standby);
                Frac down = new Frac(d.minutes + missing * need.start_min);
                if (design.standby == 0) down = down.plus(need.load_min).plus(new Frac(gap, need.replay));
                else if (!sync) down = down.plus(new Frac(design.shipMin, need.replay));
                m.loss.add(sync ? 0 : design.shipMin + need.send_min);
                m.back.add(down);
            } else if (d.kind.equals("garbled")) {
                m.loss.add(gap + d.minutes);
                m.back.add(new Frac(d.minutes + need.load_min));
            } else { // the link between the regions is cut
                m.loss.add(0L);
                m.back.add(new Frac(sync ? d.minutes : 0));
            }
        }
        m.entryMs = need.own_ms + (sync ? need.trip_ms : 0);
        Frac log = sync ? new Frac(need.sync_price) : new Frac(1440 * need.ship_price, design.shipMin);
        m.cost = new Frac(24 * need.snap_price, design.snapH).plus(design.standby * need.server_price).plus(log);
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.standby < 0 || d.standby > 12 || d.sync < 0 || d.sync > 1 || d.shipMin < 1 || d.shipMin > 60 || d.snapH < 1 || d.snapH > 48) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        boolean loss = true, back = true;
        for (int i = 0; i < need.disasters.size(); i++) {
            loss &= m.loss.get(i) <= need.disasters.get(i).loss_min;
            back &= m.back.get(i).atMost(need.disasters.get(i).back_min);
        }
        out.put("loss", loss);
        out.put("back", back);
        out.put("entry", m.entryMs <= need.limit_ms);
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
        n.servers = j.num("servers");
        n.start_min = j.num("start_min");
        n.load_min = j.num("load_min");
        n.replay = j.num("replay");
        n.send_min = j.num("send_min");
        n.own_ms = j.num("own_ms");
        n.trip_ms = j.num("trip_ms");
        n.limit_ms = j.num("limit_ms");
        n.server_price = j.num("server_price");
        n.ship_price = j.num("ship_price");
        n.snap_price = j.num("snap_price");
        n.sync_price = j.num("sync_price");
        n.budget = j.num("budget");
        n.disasters = new ArrayList<>();
        for (Json row : j.list("disasters")) {
            Disaster d = new Disaster();
            d.kind = row.text("kind");
            d.minutes = row.num("minutes");
            d.loss_min = row.num("loss_min");
            d.back_min = row.num("back_min");
            n.disasters.add(d);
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
            System.out.println("{\"standby\": " + d.standby + ", \"sync\": " + d.sync + ", \"ship_min\": " + d.shipMin + ", \"snap_h\": " + d.snapH + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
