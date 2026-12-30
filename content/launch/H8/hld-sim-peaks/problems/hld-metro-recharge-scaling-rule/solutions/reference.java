import java.io.*;
import java.util.*;

/** The day and its limits. Every name is the one in the statement. */
class Need {
    long[] load; // requests a second in each slot
    long server_rps, start, least, most, max_turns, price, budget;
}

class Design {
    final long up, down, step;

    Design(long up, long down, long step) {
        this.up = up;
        this.down = down;
        this.step = step;
    }
}

class Planner {
    /** The scaling rule, or null when no rule holds every need. */
    static Design rule(Need need) {
        Design best = null;
        long price = Long.MAX_VALUE;
        for (int up = 5; up <= 100; up += 5) {
            for (int down = 0; down < 100; down += 5) {
                for (int step = 1; step <= 10; step++) {
                    Design design = new Design(up, down, step);
                    Result day = Simulator.simulate(need, design);
                    if (day.overload == 0 && day.turns <= need.max_turns && day.cost < price) {
                        price = day.cost;
                        best = design;
                    }
                }
            }
        }
        return price > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long overload, turns, cost;
}

class Simulator {
    /** One day under this rule: the slots with overload, the turns and the bill. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        long n = need.start;
        int way = 0; // of the last change: 1 for an add, -1 for a remove
        for (int i = 0; i < need.load.length; i++) {
            long load = need.load[i], room = n * need.server_rps, after = n;
            if (load > room) m.overload++;
            m.cost += n * need.price;
            if (i == need.load.length - 1) break;
            if (load * 100 > design.up * room) after = Math.min(need.most, n + design.step);
            else if (load * 100 < design.down * room) after = Math.max(need.least, n - design.step);
            if (after != n) {
                int now = after > n ? 1 : -1;
                if (way == -now) m.turns++;
                way = now;
            }
            n = after;
        }
        return m;
    }

    /** Each need with true when this rule holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.up < 5 || d.up > 100 || d.up % 5 != 0 || d.down < 0 || d.down > 95 || d.down % 5 != 0 || d.step < 1 || d.step > 10) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("overload", m.overload == 0);
        out.put("turns", m.turns <= need.max_turns);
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
        n.load = j.list("load").stream().mapToLong(Json::num).toArray();
        n.server_rps = j.num("server_rps");
        n.start = j.num("start");
        n.least = j.num("least");
        n.most = j.num("most");
        n.max_turns = j.num("max_turns");
        n.price = j.num("price");
        n.budget = j.num("budget");
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(in.readLine().trim());
        while (t-- > 0) {
            Need need = read(Json.read(in.readLine()));
            Design d = Planner.rule(need);
            if (d == null) {
                System.out.println("null\nno design");
                continue;
            }
            System.out.println("{\"up\": " + d.up + ", \"down\": " + d.down + ", \"step\": " + d.step + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
