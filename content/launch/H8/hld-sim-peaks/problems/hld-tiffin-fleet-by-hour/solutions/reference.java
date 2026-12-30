import java.io.*;
import java.util.*;

/** The day and its limits. Every name is the one in the statement. */
class Need {
    long[] orders; // requests a second in each of the 24 hours
    long server_rps, delay, most_new, most, price, budget;
}

class Planner {
    /** The servers of each of the 24 hours, or null when no plan holds every need. */
    static long[] plan(Need need) {
        long[] fleet = new long[24];
        long full = 70 * need.server_rps;
        for (int h = 0; h < 24; h++) {
            long wanted = Math.max(1, (need.orders[h] * 100 + full - 1) / full);
            for (int back = 0; back <= need.delay; back++) {
                int early = (h - back + 24) % 24;
                fleet[early] = Math.max(fleet[early], wanted);
            }
        }
        for (int step = 47; step >= 0; step--) {
            int h = step % 24;
            fleet[h] = Math.max(fleet[h], fleet[(h + 1) % 24] - need.most_new);
        }
        long largest = Arrays.stream(fleet).max().getAsLong(), all = Arrays.stream(fleet).sum();
        return largest > need.most || all * need.price > need.budget ? null : fleet;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long[] ready = new long[24];
    long starts = Long.MIN_VALUE, most, cost;
}

class Simulator {
    /** A day of the app with this plan. The hour before hour 0 is hour 23. */
    static Result simulate(Need need, long[] design) {
        Result m = new Result();
        for (int h = 0; h < 24; h++) {
            m.ready[h] = design[h];
            for (int back = 1; back <= need.delay; back++) m.ready[h] = Math.min(m.ready[h], design[(h - back + 24) % 24]);
            m.starts = Math.max(m.starts, design[h] - design[(h + 23) % 24]);
            m.most = Math.max(m.most, design[h]);
            m.cost += design[h] * need.price;
        }
        return m;
    }

    /** Each need with true when this plan holds it. */
    static Map<String, Boolean> report(Need need, long[] design) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (design.length != 24 || Arrays.stream(design).anyMatch(n -> n < 1 || n > 500)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, design);
        boolean load = true;
        for (int h = 0; h < 24; h++) load &= need.orders[h] * 100 <= 70 * m.ready[h] * need.server_rps;
        out.put("load", load);
        out.put("starts", m.starts <= need.most_new);
        out.put("most", m.most <= need.most);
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
        n.orders = j.list("orders").stream().mapToLong(Json::num).toArray();
        n.server_rps = j.num("server_rps");
        n.delay = j.num("delay");
        n.most_new = j.num("most_new");
        n.most = j.num("most");
        n.price = j.num("price");
        n.budget = j.num("budget");
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            long[] fleet = Planner.plan(need);
            if (fleet == null) {
                System.out.println("null\nno design");
                continue;
            }
            System.out.println(Arrays.toString(fleet));
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, fleet).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
