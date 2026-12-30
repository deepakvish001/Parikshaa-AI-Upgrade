import java.io.*;
import java.util.*;

record Plan(long fee, long free, long price, long rate) {}

record Line(String key, long amount) {}

record Bill(long total, List<Line> lines) {}

class Platform {
    private static final int MONTH = 2592000;

    private final Map<String, Plan> plans;
    private final int grace;

    Platform(Map<String, Plan> plans, int grace) {
        this.plans = plans;
        this.grace = grace;
    }

    void open(String account, String plan) {
        // TODO
    }

    void change(int now, String account, String plan) {
    }

    String makeKey(int now, String account) {
        return "k1";
    }

    String replace(int now, String key) {
        return null;
    }

    String call(int now, String key, String request, long units) {
        return "bad key";
    }

    Bill bill(String account, int month) {
        return new Bill(0, List.of());
    }
}

// ---- The program around your class: it plays the customers, who repeat calls when an answer is lost. ----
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
        Json first = Json.read(in.readLine());
        Map<String, Plan> plans = new LinkedHashMap<>();
        first.get("plans").map().forEach((name, p) -> plans.put(name, new Plan(p.num("fee"), p.num("free"), p.num("price"), p.num("rate"))));
        Platform platform = new Platform(plans, (int) first.num("grace"));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "open" -> platform.open(w[1], w[2]);
                case "change" -> platform.change(Integer.parseInt(w[1]), w[2], w[3]);
                case "make_key" -> out.append(platform.makeKey(Integer.parseInt(w[1]), w[2])).append("\n");
                case "replace" -> {
                    String key = platform.replace(Integer.parseInt(w[1]), w[2]);
                    out.append(key == null ? "no key" : key).append("\n");
                }
                case "call" -> out.append(w[3]).append(" ").append(platform.call(Integer.parseInt(w[1]), w[2], w[3], Long.parseLong(w[4]))).append("\n");
                default -> {
                    Bill bill = platform.bill(w[1], Integer.parseInt(w[2]));
                    out.append(w[1]).append(" total ").append(bill.total());
                    for (Line line : bill.lines()) out.append(" ").append(line.key()).append("=").append(line.amount());
                    out.append("\n");
                }
            }
        }
        System.out.print(out);
    }
}
