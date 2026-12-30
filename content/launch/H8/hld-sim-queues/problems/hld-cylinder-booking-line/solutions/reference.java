import java.io.*;
import java.util.*;

/** The day on the phone. Every name is the one in the statement. */
class Need {
    long[] calls; // callers in each minute
    long per_worker, limit, max_refused, worker_price, line_price, budget;
}

class Design {
    final long workers, queueLimit;

    Design(long workers, long queueLimit) {
        this.workers = workers;
        this.queueLimit = queueLimit;
    }
}

class Planner {
    /** The agents and the queue, or null when no design holds every need. */
    static Design plan(Need need) {
        long callers = Arrays.stream(need.calls).sum(), price = Long.MAX_VALUE;
        Design best = null;
        for (long workers = 1; workers <= 100; workers++) {
            long low = 1, high = 501; // the shortest queue that refuses few enough; 501 is none
            while (low < high) {
                long middle = (low + high) / 2;
                Result m = Simulator.simulate(need, new Design(workers, middle));
                if (m.refused * 100 <= need.max_refused * callers) high = middle;
                else low = middle + 1;
            }
            if (low == 501) continue;
            Design design = new Design(workers, low);
            Result m = Simulator.simulate(need, design);
            if (m.wait <= need.limit && m.cost < price) {
                price = m.cost;
                best = design;
            }
        }
        return price > need.budget ? null : best;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long refused, wait, cost;
}

class Simulator {
    /** One day on the phone: callers refused, the longest wait of a caller who joined, and the price. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        long can = design.workers * need.per_worker, waiting = 0;
        for (long calls : need.calls) {
            long joined = Math.min(calls, design.queueLimit - waiting);
            m.refused += calls - joined;
            waiting += joined;
            if (waiting > 0) m.wait = Math.max(m.wait, (waiting - 1) / can); // the last caller in the queue
            waiting -= Math.min(waiting, can);
        }
        m.cost = design.workers * need.worker_price + design.queueLimit * need.line_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.workers < 1 || d.workers > 100 || d.queueLimit < 1 || d.queueLimit > 500) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("refused", m.refused * 100 <= need.max_refused * Arrays.stream(need.calls).sum());
        out.put("wait", m.wait <= need.limit);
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
        n.calls = j.list("calls").stream().mapToLong(Json::num).toArray();
        n.per_worker = j.num("per_worker");
        n.limit = j.num("limit");
        n.max_refused = j.num("max_refused");
        n.worker_price = j.num("worker_price");
        n.line_price = j.num("line_price");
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
            System.out.println("{\"workers\": " + d.workers + ", \"queue_limit\": " + d.queueLimit + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
