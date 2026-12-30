import java.io.*;
import java.util.*;

/** What the service must carry. Every name is the one in the statement. */
class Need {
    long grow_giant, grow_small, window_min, merge_min, giant_by, budget;
    long[] firms; // sizes in blocks; firm 0 is the giant
    List<Kind> kinds;
}

record Kind(long blocks, long minutes, long price) {}

class Design {
    final int kind;
    final List<List<Integer>> shards; // the firm numbers on each shard

    Design(int kind, List<List<Integer>> shards) {
        this.kind = kind;
        this.shards = shards;
    }
}

class Planner {
    /** The kind and the firms of every shard, or null when no design holds every need. */
    static Design plan(Need need) {
        for (int k = 0; k < need.kinds.size(); k++) {
            Kind kind = need.kinds.get(k);
            int most = (int) Math.min(60, need.budget / kind.price());
            long tonight = need.window_min / kind.minutes();
            // Free blocks for small firms, counted as they are today, on a shard without the giant.
            long plain = Math.min(tonight, 100 * kind.blocks() / need.grow_small);
            for (int pieces = 1; pieces <= most; pieces++) {
                long piece = (need.firms[0] + pieces - 1) / pieces;
                long merge = pieces > 1 ? pieces * need.merge_min : 0;
                if (piece * kind.minutes() + merge > need.giant_by) continue;
                long later = 100 * kind.blocks() - piece * need.grow_giant;
                if (piece > tonight || later < 0) continue;
                long[] free = new long[most];
                Arrays.fill(free, plain);
                Arrays.fill(free, 0, pieces, Math.min(tonight - piece, later / need.grow_small));
                List<List<Integer>> shards = pack(need.firms, free, pieces);
                if (shards != null) return new Design(k, shards);
            }
        }
        return null;
    }

    /** The small firms, biggest first, each on the first shard with room for it. Each size divides the next, so it does not matter which shard a firm takes. */
    private static List<List<Integer>> pack(long[] firms, long[] free, int pieces) {
        List<List<Integer>> shards = new ArrayList<>();
        for (int i = 0; i < free.length; i++) shards.add(new ArrayList<>(i < pieces ? List.of(0) : List.of()));
        for (long size = 16; size >= 1; size /= 2) {
            for (int firm = 1; firm < firms.length; firm++) {
                if (firms[firm] != size) continue;
                int i = 0;
                while (i < free.length && free[i] < size) i++;
                if (i == free.length) return null;
                free[i] -= size;
                shards.get(i).add(firm);
            }
        }
        shards.removeIf(List::isEmpty);
        return shards;
    }
}

// ---- The simulator. The judge runs your design in the same one. ----
class Result {
    final List<Long> night = new ArrayList<>(), later = new ArrayList<>(); // of every shard; later in hundredths of a block
    long giantMin, cost;
}

class Simulator {
    /** The pay night and the blocks after a year on every shard, and when the giant's payslips are ready. */
    static Result simulate(Need need, Design design) {
        Kind kind = need.kinds.get(design.kind);
        long pieces = design.shards.stream().filter(shard -> shard.contains(0)).count();
        long piece = (need.firms[0] + pieces - 1) / pieces; // rounded up
        Result m = new Result();
        for (List<Integer> shard : design.shards) {
            long small = 0, big = 0;
            for (int firm : shard) {
                if (firm == 0) big = piece;
                else small += need.firms[firm];
            }
            m.night.add((small + big) * kind.minutes());
            m.later.add(small * need.grow_small + big * need.grow_giant);
        }
        m.giantMin = piece * kind.minutes() + (pieces > 1 ? pieces * need.merge_min : 0);
        m.cost = design.shards.size() * kind.price();
        return m;
    }

    /** Is this a placement at all: a kind, 1 to 60 lists, the giant somewhere, and every other firm exactly once? */
    static boolean placed(Need need, Design design) {
        if (design.kind < 0 || design.kind >= need.kinds.size() || design.shards.isEmpty() || design.shards.size() > 60) return false;
        int[] times = new int[need.firms.length];
        for (List<Integer> shard : design.shards) {
            if (new HashSet<>(shard).size() != shard.size()) return false;
            for (int firm : shard) {
                if (firm < 0 || firm >= times.length) return false;
                times[firm]++;
            }
        }
        return times[0] >= 1 && Arrays.stream(times, 1, times.length).allMatch(n -> n == 1);
    }

    /** Each need with true when this design holds it. */
    static Map<String, Boolean> report(Need need, Design design) {
        Map<String, Boolean> out = new LinkedHashMap<>();
        if (!placed(need, design)) {
            out.put("design", false);
            return out;
        }
        Result m = simulate(need, design);
        out.put("night", Collections.max(m.night) <= need.window_min);
        out.put("giant", m.giantMin <= need.giant_by);
        out.put("room", Collections.max(m.later) <= 100 * need.kinds.get(design.kind).blocks());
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
        n.grow_giant = j.num("grow_giant");
        n.grow_small = j.num("grow_small");
        n.window_min = j.num("window_min");
        n.merge_min = j.num("merge_min");
        n.giant_by = j.num("giant_by");
        n.budget = j.num("budget");
        n.firms = j.list("firms").stream().mapToLong(Json::num).toArray();
        n.kinds = j.list("kinds").stream().map(r -> new Kind(r.at(0).num(), r.at(1).num(), r.at(2).num())).toList();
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
            System.out.println("{\"kind\": " + d.kind + ", \"shards\": " + d.shards + "}"); // a list prints itself as [[0, 2], [1]]
            StringJoiner line = new StringJoiner(" ");
            Simulator.report(need, d).forEach((name, ok) -> line.add(name + (ok ? ":ok" : ":fail")));
            System.out.println(line);
        }
    }
}
