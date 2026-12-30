import java.io.*;
import java.util.*;

class Surge {
    private final int window, hold, step, cap;
    private final Map<String, List<String>> near;
    private final Map<String, Integer> price = new HashMap<>();
    private final Map<String, Ping> cabs = new HashMap<>(); // the one ping that matters
    private final Map<Visit, Integer> asked = new HashMap<>(); // the last time
    private final Map<Visit, Promise> promised = new HashMap<>();

    private record Ping(int at, String area) {}

    private record Visit(String area, String rider) {}

    private record Promise(int since, int percent) {}

    Surge(int window, int hold, int step, int cap, Map<String, List<String>> near) {
        this.window = window;
        this.hold = hold;
        this.step = step;
        this.cap = cap;
        this.near = near;
        for (String area : near.keySet()) price.put(area, 100);
    }

    void ping(int now, int at, String cab, String area) {
        Ping last = cabs.get(cab);
        if (last == null || at >= last.at) cabs.put(cab, new Ping(at, area));
    }

    int ask(int now, String area, String rider) {
        Visit visit = new Visit(area, rider);
        asked.put(visit, now);
        Promise promise = promised.get(visit);
        if (promise == null || now >= promise.since + hold) {
            promise = new Promise(now, price.get(area));
            promised.put(visit, promise);
        }
        return promise.percent;
    }

    /** An area's own count twice and each neighbour's once. */
    private int mix(Map<String, Integer> own, String area) {
        int sum = 2 * own.getOrDefault(area, 0);
        for (String other : near.get(area)) sum += own.getOrDefault(other, 0);
        return sum;
    }

    Map<String, Integer> tick(int now) {
        Map<String, Integer> riders = new HashMap<>(), free = new HashMap<>();
        asked.forEach((visit, time) -> {
            if (time > now - window) riders.merge(visit.area, 1, Integer::sum);
        });
        for (Ping p : cabs.values()) if (p.at > now - window && p.area != null) free.merge(p.area, 1, Integer::sum);
        for (String area : near.keySet()) {
            int demand = mix(riders, area), supply = mix(free, area), target = 100;
            if (demand > supply) target = supply == 0 ? cap : Math.min(cap, 100 * demand / supply);
            int distance = target - price.get(area);
            int move = Math.min(step, (Math.abs(distance) + 1) / 2);
            price.merge(area, distance > 0 ? move : -move, Integer::sum);
        }
        return new HashMap<>(price);
    }
}

// ---- The program around your class: it plays the riders and the slow network of the cabs. ----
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
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Json set = Json.read(in.readLine());
        Map<String, List<String>> near = new LinkedHashMap<>();
        set.get("near").map().forEach((area, others) -> near.put(area, others.list().stream().map(Json::text).toList()));
        Surge surge = new Surge((int) set.num("window"), (int) set.num("hold"), (int) set.num("step"), (int) set.num("cap"), near);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("ping")) {
                surge.ping(now, Integer.parseInt(w[2]), w[3], w[4].equals("-") ? null : w[4]);
            } else if (w[0].equals("ask")) {
                out.append(w[3]).append(" ").append(surge.ask(now, w[2], w[3])).append("\n");
            } else {
                out.append("tick ").append(now);
                new TreeMap<>(surge.tick(now)).forEach((area, percent) -> out.append(" ").append(area).append("=").append(percent));
                out.append("\n");
            }
        }
        System.out.print(out);
    }
}
