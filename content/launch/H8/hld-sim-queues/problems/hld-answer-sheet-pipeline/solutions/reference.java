import java.io.*;
import java.util.*;

/** The day in the centre. Every name is the one in the statement. */
class Need {
    long[] sheets; // sheets that arrive in each slot
    long[][] rates; // for each slot: scan, read, upload
    long[] prices; // scan, read, upload
    long noon, room, move_price, budget;
}

class Design {
    final long scan, read, upload, move;

    Design(long scan, long read, long upload, long move) {
        this.scan = scan;
        this.read = read;
        this.upload = upload;
        this.move = move;
    }
}

class Planner {
    /** The staff of the day, or null when no design holds every need. */
    static Design plan(Need need) {
        long total = sum(need.sheets), price = need.budget + 1;
        Design best = null;
        for (long scan = 1; scan <= 15; scan++) {
            long[] scanned = stage(need, need.sheets, scan, scan, 0);
            if (sum(scanned) < total) continue;
            for (long reader = 1; reader <= 15; reader++) {
                for (long move = -14; move < reader; move++) {
                    long fixed = scan * need.prices[0] + reader * need.prices[1] + Math.abs(move) * need.move_price;
                    long low = Math.max(1, 1 - move);
                    long high = Math.min(15, (price - 1 - fixed) / need.prices[2]); // more uploaders would not be cheaper than the best
                    if (low > high) continue;
                    long[] read = stage(need, scanned, reader, reader - move, 1);
                    if (sum(read) < total || !holds(need, scanned, read, high, move)) continue;
                    while (low < high) {
                        long middle = (low + high) / 2;
                        if (holds(need, scanned, read, middle, move)) high = middle;
                        else low = middle + 1;
                    }
                    best = new Design(scan, reader, low, move);
                    price = fixed + low * need.prices[2];
                }
            }
        }
        return best;
    }

    /** What stage 0, 1 or 2 hands on in each slot. Sheets of the same slot count only for the scanners. */
    private static long[] stage(Need need, long[] comes, long people, long later, int which) {
        long[] out = new long[comes.length];
        long pile = 0;
        for (int t = 0; t < comes.length; t++) {
            if (which == 0) pile += comes[t];
            out[t] = Math.min(pile, (t < need.noon ? people : later) * need.rates[t][which]);
            pile -= out[t];
            if (which != 0) pile += comes[t];
        }
        return out;
    }

    private static boolean holds(Need need, long[] scanned, long[] read, long upload, long move) {
        long[] out = stage(need, read, upload, upload + move, 2);
        long disk = 0;
        for (int t = 0; t < out.length; t++) {
            disk += scanned[t] - out[t];
            if (disk > need.room) return false;
        }
        return sum(out) == sum(need.sheets);
    }

    private static long sum(long[] sheets) {
        return Arrays.stream(sheets).sum();
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    long smallest, fullest, left, cost;
}

class Simulator {
    /** One day in the centre: the smallest team, the fullest disk, the sheets left in the evening, the price. */
    static Result simulate(Need need, Design d) {
        Result m = new Result();
        long paper = 0, scanned = 0, checked = 0; // checked is the read pile
        for (int t = 0; t < need.sheets.length; t++) {
            long moved = t >= need.noon ? d.move : 0;
            long[] rate = need.rates[t];
            paper += need.sheets[t];
            checked -= Math.min(checked, Math.max(0, d.upload + moved) * rate[2]);
            long done = Math.min(scanned, Math.max(0, d.read - moved) * rate[1]);
            scanned -= done;
            checked += done;
            done = Math.min(paper, d.scan * rate[0]);
            paper -= done;
            scanned += done;
            m.fullest = Math.max(m.fullest, scanned + checked);
        }
        m.smallest = Math.min(d.read - d.move, d.upload + d.move);
        m.left = paper + scanned + checked;
        m.cost = d.scan * need.prices[0] + d.read * need.prices[1] + d.upload * need.prices[2] + Math.abs(d.move) * need.move_price;
        return m;
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design d) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (d.scan < 1 || d.scan > 15 || d.read < 1 || d.read > 15 || d.upload < 1 || d.upload > 15 || d.move < -14 || d.move > 14) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, d);
        out.put("staff", m.smallest >= 1);
        out.put("disk", m.fullest <= need.room);
        out.put("evening", m.left == 0);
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
    static long[] numbers(Json list) {
        return list.list().stream().mapToLong(Json::num).toArray();
    }

    static Need read(Json j) {
        Need n = new Need();
        n.sheets = numbers(j.get("sheets"));
        n.rates = j.list("rates").stream().map(Main::numbers).toArray(long[][]::new);
        n.prices = numbers(j.get("prices"));
        n.noon = j.num("noon");
        n.room = j.num("room");
        n.move_price = j.num("move_price");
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
            System.out.println("{\"scan\": " + d.scan + ", \"read\": " + d.read + ", \"upload\": " + d.upload + ", \"move\": " + d.move + "}");
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
