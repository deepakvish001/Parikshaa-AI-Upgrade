import java.io.*;
import java.util.*;

/** What the site must carry. Every name is the one in the statement. */
class Need {
    long node_rps, node_mb, write_ms, fresh_ms, node_price, copy_price, budget;
    List<Page> pages; // hottest first
}

record Page(long id, long rps, long mb) {}

class Design {
    final long nodes, hot, copies;

    Design(long nodes, long hot, long copies) {
        this.nodes = nodes;
        this.hot = hot;
        this.copies = copies;
    }
}

class Planner {
    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        long reads = need.pages.stream().mapToLong(Page::rps).sum();
        long mostCopies = Math.min(12, need.fresh_ms / need.write_ms);
        for (long nodes = 1; nodes <= 24; nodes++) {
            long left = need.budget - nodes * need.node_price;
            if (left < 0) break;
            if (reads * 100 > 75 * need.node_rps * nodes) continue; // too much for so few nodes, however well it is shared
            for (long copies = 1; copies <= Math.min(nodes, mostCopies); copies++) {
                long mostHot = copies > 1 ? need.pages.size() : 0;
                for (long hot = 0; hot <= mostHot && hot * (copies - 1) * need.copy_price <= left; hot++) {
                    Design design = new Design(nodes, hot, copies);
                    if (!Simulator.report(need, design).containsValue(false)) return design;
                }
            }
        }
        return null;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long[] load, memory; // of every node
    long correctMs, cost;
}

class Simulator {
    /** The load and the memory of every node at the peak, with this design. */
    static Result simulate(Need need, Design design) {
        int nodes = (int) design.nodes;
        Result m = new Result();
        m.load = new long[nodes];
        m.memory = new long[nodes];
        for (int place = 0; place < need.pages.size(); place++) {
            Page page = need.pages.get(place);
            long own = place < design.hot ? design.copies : 1;
            long share = (page.rps() + own - 1) / own; // rounded up
            for (long k = 0; k < own; k++) {
                int node = (int) ((page.id() + k) % nodes);
                m.load[node] += share;
                m.memory[node] += page.mb();
            }
        }
        m.correctMs = (design.hot > 0 ? design.copies : 1) * need.write_ms;
        m.cost = nodes * need.node_price + design.hot * (design.copies - 1) * need.copy_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.nodes < 1 || d.nodes > 24 || d.hot < 0 || d.hot > need.pages.size() || d.copies < 1 || d.copies > 12 || d.copies > d.nodes) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("load", Arrays.stream(m.load).max().getAsLong() * 100 <= 75 * need.node_rps);
        out.put("memory", Arrays.stream(m.memory).max().getAsLong() <= need.node_mb);
        out.put("fresh", m.correctMs <= need.fresh_ms);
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
        n.node_rps = j.num("node_rps");
        n.node_mb = j.num("node_mb");
        n.write_ms = j.num("write_ms");
        n.fresh_ms = j.num("fresh_ms");
        n.node_price = j.num("node_price");
        n.copy_price = j.num("copy_price");
        n.budget = j.num("budget");
        n.pages = j.list("pages").stream().map(r -> new Page(r.at(0).num(), r.at(1).num(), r.at(2).num())).toList();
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
            System.out.println("{\"nodes\": " + d.nodes + ", \"hot\": " + d.hot + ", \"copies\": " + d.copies + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
