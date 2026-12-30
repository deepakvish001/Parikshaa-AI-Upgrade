import java.io.*;
import java.util.*;

/** The day and its limits. Every name is the one in the statement. */
class Need {
    long[] arrivals; // photos that come in each slot
    long per_worker, limit, shift, licences, worker_price, extra_price, budget;
}

class Design {
    final long workers, extra, start;

    Design(long workers, long extra, long start) {
        this.workers = workers;
        this.extra = extra;
        this.start = start;
    }
}

class Planner {
    /** The workers and the shift, or null when no design holds every need. */
    static Design plan(Need need) {
        int slots = need.arrivals.length;
        // a queue longer than the photos of the last limit + 1 slots holds one that is too old
        long[] room = new long[slots];
        for (int t = 0; t < slots - 1; t++)
            for (int came = (int) Math.max(0, t - need.limit); came <= t; came++) room[t] += need.arrivals[came];

        long most = Math.min(60, need.licences), price = Long.MAX_VALUE;
        Design best = null;
        for (int start = 0; start < slots; start++) {
            long extra = most;
            for (long workers = 1; workers <= Math.min(most, need.budget / need.worker_price); workers++) {
                if (!holds(need, room, workers, extra, start)) continue;
                while (extra > 0 && holds(need, room, workers, extra - 1, start)) extra--;
                long cost = workers * need.worker_price + extra * need.extra_price;
                if (workers + extra <= need.licences && cost < price) {
                    price = cost;
                    best = new Design(workers, extra, start);
                }
                if (extra == 0) break;
            }
        }
        return price > need.budget ? null : best;
    }

    private static boolean holds(Need need, long[] room, long workers, long extra, long start) {
        long queue = 0;
        for (int t = 0; t < room.length; t++) {
            long there = start <= t && t < start + need.shift ? workers + extra : workers;
            queue = Math.max(0, queue + need.arrivals[t] - there * need.per_worker);
            if (queue > room[t]) return false;
        }
        return true;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long oldest, left, cost;
}

class Simulator {
    /** One day with these workers: the greatest age at a count, what is left at the end, and the price. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        Deque<long[]> queue = new ArrayDeque<>(); // slot and photos, the oldest in front
        for (int t = 0; t < need.arrivals.length; t++) {
            if (need.arrivals[t] > 0) queue.addLast(new long[] {t, need.arrivals[t]});
            boolean shift = design.start <= t && t < design.start + need.shift;
            long can = (design.workers + (shift ? design.extra : 0)) * need.per_worker;
            while (!queue.isEmpty() && can > 0) {
                long[] first = queue.getFirst();
                long done = Math.min(can, first[1]);
                can -= done;
                first[1] -= done;
                if (first[1] == 0) queue.removeFirst();
            }
            if (!queue.isEmpty()) m.oldest = Math.max(m.oldest, t - queue.getFirst()[0]);
        }
        for (long[] photos : queue) m.left += photos[1];
        m.cost = design.workers * need.worker_price + design.extra * need.extra_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.workers < 1 || d.workers > 60 || d.extra < 0 || d.extra > 60 || d.start < 0 || d.start > 47) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("oldest", m.oldest <= need.limit);
        out.put("closing", m.left == 0);
        out.put("licences", d.workers + d.extra <= need.licences);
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
        n.per_worker = j.num("per_worker");
        n.limit = j.num("limit");
        n.shift = j.num("shift");
        n.licences = j.num("licences");
        n.worker_price = j.num("worker_price");
        n.extra_price = j.num("extra_price");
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
            System.out.println("{\"workers\": " + d.workers + ", \"extra\": " + d.extra + ", \"start\": " + d.start + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
