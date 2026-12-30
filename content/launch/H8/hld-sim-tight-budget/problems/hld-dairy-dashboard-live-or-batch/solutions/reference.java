import java.io.*;
import java.util.*;

/** Every name is the one in the statement. */
class Feature {
    long events, scan_s, run_price, stale_min, exact;
}

class Need {
    Feature[] features;
    long worker_eps, batch_price, live_price, stream_price, budget;
}

class Design {
    final int[] modes; // f1 to f5
    final long batchWorkers, liveWorkers;

    Design(int[] modes, long batchWorkers, long liveWorkers) {
        this.modes = modes;
        this.batchWorkers = batchWorkers;
        this.liveWorkers = liveWorkers;
    }
}

class Planner {
    static final long[] PERIODS = {0, 10, 60, 1440}; // minutes, by mode; 0 is live

    /** The design to rent, or null when no design holds every need. */
    static Design plan(Need need) {
        Design best = null;
        long price = Long.MAX_VALUE;
        for (int code = 0; code < 1024; code++) { // two bits for the mode of each feature
            int[] modes = new int[5];
            long work = 0, events = 0, batch = 0, shortest = 1440;
            boolean fits = true;
            for (int i = 0; i < 5 && fits; i++) {
                Feature f = need.features[i];
                int mode = modes[i] = code >> 2 * (4 - i) & 3;
                if (mode == 0) {
                    events += f.events;
                    fits = f.exact == 0;
                    continue;
                }
                fits = PERIODS[mode] < f.stale_min;
                if (!fits) break;
                work += f.scan_s;
                shortest = Math.min(shortest, PERIODS[mode]);
                batch = Math.max(batch, up(work, 60 * (f.stale_min - PERIODS[mode])));
            }
            batch = Math.max(batch, up(work, 60 * shortest));
            long live = up(events * 100, 70 * need.worker_eps);
            if (!fits || batch > 200 || live > 200) continue;
            Design design = new Design(modes, batch, live);
            long cost = Simulator.simulate(need, design).cost;
            if (cost < price) {
                price = cost;
                best = design;
            }
        }
        return price <= need.budget ? best : null;
    }

    /** a / b, rounded up. */
    private static long up(long a, long b) { return (a + b - 1) / b; }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    List<long[]> ends = new ArrayList<>(); // of each batch run: period, stale_min, worker-seconds until it ends
    long work, events, cost;
    boolean lateSlips;
}

class Simulator {
    /** The midnight runs, the live load and the cost of a day. */
    static Result simulate(Need need, Design d) {
        Result m = new Result();
        m.cost = d.batchWorkers * need.batch_price + d.liveWorkers * need.live_price;
        for (int i = 0; i < 5; i++) {
            Feature f = need.features[i];
            long period = Planner.PERIODS[d.modes[i]];
            if (period == 0) {
                m.events += f.events;
                m.lateSlips |= f.exact == 1;
                continue;
            }
            m.work += f.scan_s;
            m.ends.add(new long[] {period, f.stale_min, m.work});
            m.cost += 1440 / period * f.run_price;
        }
        if (m.ends.size() < 5) m.cost += need.stream_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        boolean isDesign = d.modes.length == 5 && inside(d.batchWorkers, 200) && inside(d.liveWorkers, 200);
        for (int mode : d.modes) isDesign = isDesign && inside(mode, 3);
        if (!isDesign) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        // a run ends after work / batch seconds: both sides are multiplied by batch, so all numbers stay whole
        long batch = d.batchWorkers, shortest = m.ends.stream().mapToLong(e -> e[0]).min().orElse(0);
        boolean some = batch > 0 || m.ends.isEmpty();
        out.put("fresh", some && m.ends.stream().allMatch(e -> e[2] <= (e[1] - e[0]) * 60 * batch));
        out.put("done", some && m.work <= shortest * 60 * batch);
        out.put("live", m.events * 100 <= 70 * d.liveWorkers * need.worker_eps);
        out.put("exact", !m.lateSlips);
        out.put("cost", m.cost <= need.budget);
        return out;
    }

    private static boolean inside(long x, long high) { return 0 <= x && x <= high; }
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
    static Feature feature(Json j) {
        Feature f = new Feature();
        f.events = j.num("events");
        f.scan_s = j.num("scan_s");
        f.run_price = j.num("run_price");
        f.stale_min = j.num("stale_min");
        f.exact = j.num("exact");
        return f;
    }

    static Need read(Json j) {
        Need n = new Need();
        n.features = j.list("features").stream().map(Main::feature).toArray(Feature[]::new);
        n.worker_eps = j.num("worker_eps");
        n.batch_price = j.num("batch_price");
        n.live_price = j.num("live_price");
        n.stream_price = j.num("stream_price");
        n.budget = j.num("budget");
        return n;
    }

    static String json(Design d) {
        StringBuilder out = new StringBuilder("{");
        for (int i = 0; i < d.modes.length; i++) out.append("\"f").append(i + 1).append("\": ").append(d.modes[i]).append(", ");
        return out + "\"batch_workers\": " + d.batchWorkers + ", \"live_workers\": " + d.liveWorkers + "}";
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
            System.out.println(json(d));
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
