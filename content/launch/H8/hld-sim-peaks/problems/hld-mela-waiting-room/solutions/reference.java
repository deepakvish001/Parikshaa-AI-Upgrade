import java.io.*;
import java.util.*;

/** The rush and its limits. Every name is the one in the statement. */
class Need {
    long[] arrivals; // people who come in minute 0, 1, 2 and so on
    long stay, inside_calls, wait_calls, server_rpm, wait_limit, inside_max, price, budget;
}

class Design {
    final long admit, servers;

    Design(long admit, long servers) {
        this.admit = admit;
        this.servers = servers;
    }
}

class Planner {
    /** The waiting room and the servers, or null when no design holds every need. */
    static Design plan(Need need) {
        long people = Arrays.stream(need.arrivals).sum();
        long minutes = need.arrivals.length + need.wait_limit;
        long slowest = (people + minutes - 1) / minutes; // with fewer a minute, somebody waits too long
        long fastest = Math.min(2000, Arrays.stream(need.arrivals).max().getAsLong()); // with more, the line is empty all the same
        Design best = null;
        for (long admit = slowest; admit <= fastest; admit++) {
            Result rush = Simulator.simulate(need, new Design(admit, 1));
            if (rush.wait > need.wait_limit || rush.inside > need.inside_max) continue;
            long servers = (rush.load * 100 + 80 * need.server_rpm - 1) / (80 * need.server_rpm);
            if (best == null || servers < best.servers) best = new Design(admit, servers);
        }
        return best == null || best.servers > 500 || best.servers * need.price > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long wait, inside, load, cost;
}

class Simulator {
    /** The rush with this waiting room: the longest wait, the most people inside, the highest load of a minute. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        Deque<long[]> line = new ArrayDeque<>(); // the minute they came, how many are left
        Deque<Long> went = new ArrayDeque<>(); // who went in during the last minutes, the newest first
        long waiting = 0, inside = 0;
        for (int minute = 0; minute < need.arrivals.length || waiting > 0; minute++) {
            if (minute < need.arrivals.length && need.arrivals[minute] > 0) {
                line.addLast(new long[] {minute, need.arrivals[minute]});
                waiting += need.arrivals[minute];
            }
            long go = Math.min(design.admit, waiting);
            waiting -= go;
            inside += go;
            went.addFirst(go);
            if (went.size() > need.stay) inside -= went.removeLast();
            while (go > 0) {
                long[] first = line.getFirst();
                m.wait = Math.max(m.wait, minute - first[0]);
                long take = Math.min(go, first[1]);
                first[1] -= take;
                go -= take;
                if (first[1] == 0) line.removeFirst();
            }
            m.inside = Math.max(m.inside, inside);
            m.load = Math.max(m.load, inside * need.inside_calls + waiting * need.wait_calls);
        }
        m.cost = design.servers * need.price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.admit < 1 || d.admit > 2000 || d.servers < 1 || d.servers > 500) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("wait", m.wait <= need.wait_limit);
        out.put("inside", m.inside <= need.inside_max);
        out.put("servers", m.load * 100 <= 80 * d.servers * need.server_rpm);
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
        n.arrivals = j.list("arrivals").stream().mapToLong(Json::num).toArray();
        n.stay = j.num("stay");
        n.inside_calls = j.num("inside_calls");
        n.wait_calls = j.num("wait_calls");
        n.server_rpm = j.num("server_rpm");
        n.wait_limit = j.num("wait_limit");
        n.inside_max = j.num("inside_max");
        n.price = j.num("price");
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
            System.out.println("{\"admit\": " + d.admit + ", \"servers\": " + d.servers + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
