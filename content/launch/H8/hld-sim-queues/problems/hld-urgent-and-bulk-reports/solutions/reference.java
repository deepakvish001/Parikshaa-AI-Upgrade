import java.io.*;
import java.util.*;

/** The morning of the lab. Every name is the one in the statement. */
class Need {
    long[][] arrivals; // for each minute: urgent, bundles
    long bulk_work, open_time, urgent_limit, bulk_limit, urgent_price, shared_price, budget;
}

class Design {
    final long urgentOnly, shared, piece;

    Design(long urgentOnly, long shared, long piece) {
        this.urgentOnly = urgentOnly;
        this.shared = shared;
        this.piece = piece;
    }
}

class Planner {
    /** The workers and the size of a piece, or null when no design holds every need. */
    static Design plan(Need need) {
        long hands = hands(need), bundles = 0;
        int first = -1, last = -1; // minutes with a bundle
        for (int m = 0; m < need.arrivals.length; m++) {
            if (need.arrivals[m][1] == 0) continue;
            bundles += need.arrivals[m][1];
            if (first < 0) first = m;
            last = m;
        }
        long time = last - first + need.bulk_limit;

        List<Design> pairs = new ArrayList<>();
        for (long lone = 0; lone <= 30; lone++)
            for (long shared = 1; shared <= 30; shared++)
                if (cost(need, lone, shared) <= need.budget && lone + shared >= hands) pairs.add(new Design(lone, shared, 1));
        pairs.sort(Comparator.comparingLong(d -> cost(need, d.urgentOnly, d.shared)));
        for (Design pair : pairs) {
            for (long piece = need.bulk_work; piece > 0; piece--) {
                long parts = (need.bulk_work + piece - 1) / piece;
                if (pair.shared * time < bundles * (need.bulk_work + parts * need.open_time)) break; // smaller pieces only add more opening
                Design design = new Design(pair.urgentOnly, pair.shared, piece);
                if (!Simulator.report(need, design).containsValue(false)) return design;
            }
        }
        return null;
    }

    private static long cost(Need need, long lone, long shared) {
        return lone * need.urgent_price + shared * need.shared_price;
    }

    /** Hands that the urgent reports need at least: all that come in minutes a to b must be sent in b - a + limit minutes. */
    private static long hands(Need need) {
        long hands = 0;
        for (int a = 0; a < need.arrivals.length; a++) {
            long total = 0;
            for (int b = a; b < need.arrivals.length; b++) {
                total += need.arrivals[b][0];
                long minutes = b - a + need.urgent_limit;
                hands = Math.max(hands, (total + minutes - 1) / minutes);
            }
        }
        return hands;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long urgent, bulk, cost;
}

class Simulator {
    /** The whole morning with this design: the slowest urgent report, the slowest piece, and the price. */
    static Result simulate(Need need, Design design) {
        Result m = new Result();
        Deque<Long> urgent = new ArrayDeque<>(); // minutes of arrival
        Deque<long[]> bulk = new ArrayDeque<>(); // minute of arrival, length
        Map<Long, Long> back = new HashMap<>(); // minute: shared workers who are free again then
        long free = design.shared;
        for (long minute = 0; minute < need.arrivals.length || !urgent.isEmpty() || !bulk.isEmpty(); minute++) {
            free += back.getOrDefault(minute, 0L);
            if (minute < need.arrivals.length) {
                long[] row = need.arrivals[(int) minute];
                for (long i = 0; i < row[0]; i++) urgent.addLast(minute);
                for (long i = 0; i < row[1]; i++)
                    for (long left = need.bulk_work; left > 0; left -= design.piece) bulk.addLast(new long[] {minute, Math.min(left, design.piece)});
            }
            long taken = Math.min(urgent.size(), design.urgentOnly + free);
            for (long i = 0; i < taken; i++) m.urgent = Math.max(m.urgent, minute + 1 - urgent.removeFirst());
            long helping = Math.max(0, taken - design.urgentOnly); // shared workers on urgent reports
            free -= helping;
            back.merge(minute + 1, helping, Long::sum);
            for (; free > 0 && !bulk.isEmpty(); free--) {
                long[] piece = bulk.removeFirst();
                long done = minute + need.open_time + piece[1];
                back.merge(done, 1L, Long::sum);
                m.bulk = Math.max(m.bulk, done - piece[0]);
            }
        }
        m.cost = design.urgentOnly * need.urgent_price + design.shared * need.shared_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.urgentOnly < 0 || d.urgentOnly > 30 || d.shared < 1 || d.shared > 30 || d.piece < 1 || d.piece > 30) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("urgent", m.urgent <= need.urgent_limit);
        out.put("bulk", m.bulk <= need.bulk_limit);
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
        n.arrivals = j.list("arrivals").stream().map(r -> new long[] {r.at(0).num(), r.at(1).num()}).toArray(long[][]::new);
        n.bulk_work = j.num("bulk_work");
        n.open_time = j.num("open_time");
        n.urgent_limit = j.num("urgent_limit");
        n.bulk_limit = j.num("bulk_limit");
        n.urgent_price = j.num("urgent_price");
        n.shared_price = j.num("shared_price");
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
            System.out.println("{\"urgent_only\": " + d.urgentOnly + ", \"shared\": " + d.shared + ", \"piece\": " + d.piece + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
