import java.io.*;
import java.util.*;

/** The three days and their limits. Every name is the one in the statement. */
class Need {
    Map<String, long[]> days; // "normal", "festival" and "outage": the calls of each slot
    Map<String, Long> lost_limit; // for the same three names
    long per_server, zones, cut_at, quota, price, budget;
}

class Design {
    final long target, least, hold;

    Design(long target, long least, long hold) {
        this.target = target;
        this.least = least;
        this.hold = hold;
    }
}

class Planner {
    /** One rule for all three days, or null when no rule holds every need. */
    static Design rule(Need need) {
        // TODO: choose target, least and hold
        return new Design(50, 10, 0);
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One day: the lost calls, the largest fleet, and the sum of the fleet over its slots. */
class Day {
    long lost, largest, total;
}

class Result {
    Map<String, Day> days = new LinkedHashMap<>(); // "normal", "festival" and "outage"
    long cost;
}

class Simulator {
    /** The three days under this rule. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        need.days.forEach((name, calls) -> {
            Day day = new Day();
            long[] want = new long[calls.length];
            long full = design.target * need.per_server;
            for (int i = 0; i < calls.length; i++) {
                long fleet = design.least;
                for (int j = (int) Math.max(0, i - 1 - design.hold); j < i; j++) fleet = Math.max(fleet, want[j]);
                long live = fleet;
                if (name.equals("outage") && i == need.cut_at) live -= (fleet + need.zones - 1) / need.zones;
                day.lost += Math.max(0, calls[i] - live * need.per_server);
                day.largest = Math.max(day.largest, fleet);
                day.total += fleet;
                want[i] = (calls[i] * 100 + full - 1) / full;
            }
            m.days.put(name, day);
        });
        m.cost = m.days.get("normal").total * need.price;
        return m;
    }

    /** Each need with true when this rule holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.target < 10 || d.target > 100 || d.least < 1 || d.least > 200 || d.hold < 0 || d.hold > 8) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        for (String day : List.of("normal", "festival", "outage")) out.put(day, m.days.get(day).lost <= need.lost_limit.get(day));
        out.put("quota", m.days.values().stream().allMatch(day -> day.largest <= need.quota));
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
        n.days = new LinkedHashMap<>();
        j.get("days").map().forEach((day, calls) -> n.days.put(day, calls.list().stream().mapToLong(Json::num).toArray()));
        n.lost_limit = new LinkedHashMap<>();
        j.get("lost_limit").map().forEach((day, limit) -> n.lost_limit.put(day, limit.num()));
        n.per_server = j.num("per_server");
        n.zones = j.num("zones");
        n.cut_at = j.num("cut_at");
        n.quota = j.num("quota");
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
            System.out.println("{\"target\": " + d.target + ", \"least\": " + d.least + ", \"hold\": " + d.hold + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
