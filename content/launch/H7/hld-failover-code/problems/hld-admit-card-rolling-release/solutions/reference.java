import java.io.*;
import java.util.*;

/** What one measure saw of one server. */
record Row(boolean up, long requests, long errors) {}

interface Fleet {
    /** Puts "new" or "old" on a server; false if the install failed. */
    boolean install(String server, String version);

    /** One row for each server, in the order of `names`. */
    List<Row> measure(List<String> names);
}

class Releaser {
    static String release(Fleet fleet, List<String> servers, int size, long extra, long least) {
        long r = 0, e = 0;
        for (Row row : fleet.measure(servers)) {
            r += row.requests();
            e += row.errors();
        }
        List<String> tried = new ArrayList<>();
        for (int first = 0; first < servers.size(); first += size) {
            for (String server : servers.subList(first, Math.min(first + size, servers.size()))) {
                tried.add(server);
                if (!fleet.install(server, "new")) return rollBack(fleet, tried);
            }
            if (!gateOpen(fleet.measure(tried), r, e, extra, least)) return rollBack(fleet, tried);
        }
        return "released";
    }

    private static boolean gateOpen(List<Row> rows, long r, long e, long extra, long least) {
        long requests = 0, errors = 0;
        for (Row row : rows) {
            if (!row.up()) return false;
            requests += row.requests();
            errors += row.errors();
        }
        return requests >= least && errors * r * 100 <= (e * 100 + extra * r) * requests;
    }

    private static String rollBack(Fleet fleet, List<String> tried) {
        for (int i = tried.size() - 1; i >= 0; i--) fleet.install(tried.get(i), "old");
        return "rolled back";
    }
}

// ---- The program around your function. ----
class TestFleet implements Fleet {
    final StringJoiner log = new StringJoiner(" ");
    private final Set<Long> fails = new HashSet<>();
    private final List<Json> runs;
    private int calls = 0;

    TestFleet(Json given) {
        for (Json number : given.list("fails")) fails.add(number.num());
        runs = given.list("runs");
    }

    public boolean install(String server, String version) {
        boolean old = version.equals("old");
        boolean works = old || !fails.contains(Long.parseLong(server.substring(1)));
        log.add((old ? "-" : works ? "+" : "!") + server);
        return works;
    }

    public List<Row> measure(List<String> names) {
        log.add("?" + names.size());
        Json run = runs.get(Math.min(calls++, runs.size() - 1));
        List<Row> rows = new ArrayList<>();
        for (String name : names) {
            Json row = run.at(Integer.parseInt(name.substring(1)) - 1);
            rows.add(new Row(row.at(0).num() == 1, row.at(1).num(), row.at(2).num()));
        }
        return rows;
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
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            Json given = Json.read(in.readLine());
            TestFleet fleet = new TestFleet(given);
            List<String> servers = new ArrayList<>();
            for (int k = 1; k <= given.num("servers"); k++) servers.add("s" + k);
            String result = Releaser.release(fleet, servers, (int) given.num("size"), given.num("extra"), given.num("least"));
            fleet.log.add("=").add(result);
            out.append(fleet.log).append("\n");
        }
        System.out.print(out);
    }
}
