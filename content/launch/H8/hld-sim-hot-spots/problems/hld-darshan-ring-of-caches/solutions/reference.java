import java.io.*;
import java.util.*;

/** What the page must carry. Every name is the one in the statement. */
class Need {
    long apps, ttl_s, node_rps, max_points, node_price, local_price, budget;
    long[][] items; // rows of id, rps, hottest first
}

class Design {
    final long nodes, points, local;

    Design(long nodes, long points, long local) {
        this.nodes = nodes;
        this.points = points;
        this.local = local;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        for (long nodes = 2; nodes <= 12; nodes++) {
            long left = need.budget - nodes * need.node_price;
            if (left < 0) break;
            // A bigger local layer never makes a node busier, so all the money left goes there.
            long local = Math.min(20, left / (need.apps * need.local_price));
            for (long points = 1; points <= Math.min(40, need.max_points / nodes); points++) {
                Design design = new Design(nodes, points, local);
                if (Simulator.busiest(need, design, -1) * 100 > 70 * need.node_rps) continue; // the quick look first: most designs end here
                if (!Simulator.report(need, design).containsValue(false)) return design;
            }
        }
        return null;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long busiest, table, cost;
    Long worst; // null with one node: nobody is left
}

class Simulator {
    /** The place of number x on the ring, 0 to 10006. */
    static long spot(long x) {
        return (x * x * 31 + x * 97 + 13) % 10007;
    }

    /** The reads a second of the busiest node, with node `down` out of the ring (-1: none is out). */
    static long busiest(Need need, Design design, int down) {
        TreeMap<Long, Integer> ring = new TreeMap<>(); // place -> node
        for (int node = 0; node < design.nodes; node++) {
            if (node == down) continue;
            for (long point = 0; point < design.points; point++) ring.putIfAbsent(spot((node + 1) * 1009 + point * 97), node); // the smaller node came first
        }
        long[] load = new long[(int) design.nodes];
        long refresh = (need.apps + need.ttl_s - 1) / need.ttl_s; // reads a second of an item in the local layer
        for (int rank = 0; rank < need.items.length; rank++) {
            long id = need.items[rank][0], rps = need.items[rank][1];
            Map.Entry<Long, Integer> owner = ring.ceilingEntry(spot(id));
            if (owner == null) owner = ring.firstEntry();
            load[owner.getValue()] += rank < design.local ? Math.min(rps, refresh) : rps;
        }
        return Arrays.stream(load).max().getAsLong();
    }

    /** The busiest node on a normal evening, and the busiest one after the worst single failure. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        m.busiest = busiest(need, design, -1);
        if (design.nodes > 1) {
            m.worst = 0L;
            for (int down = 0; down < design.nodes; down++) m.worst = Math.max(m.worst, busiest(need, design, down));
        }
        m.table = design.nodes * design.points;
        m.cost = design.nodes * need.node_price + need.apps * design.local * need.local_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.nodes < 1 || d.nodes > 12 || d.points < 1 || d.points > 40 || d.local < 0 || d.local > 20) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("load", m.busiest * 100 <= 70 * need.node_rps);
        out.put("one_down", m.worst != null && m.worst * 100 <= 95 * need.node_rps);
        out.put("table", m.table <= need.max_points);
        out.put("cost", m.cost <= need.budget);
        return out;
    }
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
        n.apps = j.num("apps");
        n.ttl_s = j.num("ttl_s");
        n.node_rps = j.num("node_rps");
        n.max_points = j.num("max_points");
        n.node_price = j.num("node_price");
        n.local_price = j.num("local_price");
        n.budget = j.num("budget");
        n.items = j.list("items").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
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
            System.out.println("{\"nodes\": " + d.nodes + ", \"points\": " + d.points + ", \"local\": " + d.local + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
