import java.io.*;
import java.util.*;

/** What a service answers. data is null when the service failed. */
record Answer(int ms, Map<String, String> data) {}

interface Services {
    /** given is the needed value, or null. */
    Answer call(String service, List<String> names, String given);
}

/** The entries of data are shown in the order of its map. */
record Screen(Map<String, String> data, Map<String, String> why, boolean partial, int ms) {}

class Merger {
    /** How a service ended: reason is null when its data came, moment is when it was over. */
    private record Result(String reason, int moment, Map<String, String> data) {}

    private final Map<String, String> needs;
    private final int deadline;
    private final Services services;
    private final Map<String, Set<String>> wanted = new HashMap<>();
    private final Map<String, Result> results = new HashMap<>();

    private Merger(Map<String, String> needs, int deadline, Services services) {
        this.needs = needs;
        this.deadline = deadline;
        this.services = services;
    }

    static Screen screen(List<String> fields, Map<String, String> needs, int deadline, Services services) {
        Merger merger = new Merger(needs, deadline, services);
        for (String field : fields) merger.want(field);
        Map<String, String> data = new LinkedHashMap<>(), why = new HashMap<>();
        for (String field : fields) {
            String[] part = field.split("\\.");
            Result result = merger.result(part[0]);
            data.put(field, result.reason() == null ? result.data().get(part[1]) : null);
            if (result.reason() != null) why.put(field, result.reason());
        }
        int ms = merger.results.values().stream().mapToInt(Result::moment).max().orElse(0);
        return new Screen(data, why, !why.isEmpty(), ms);
    }

    private void want(String field) {
        String[] part = field.split("\\.");
        if (!wanted.containsKey(part[0])) {
            wanted.put(part[0], new LinkedHashSet<>());
            if (needs.containsKey(part[0])) want(needs.get(part[0]));
        }
        wanted.get(part[0]).add(part[1]);
    }

    private Result result(String service) {
        if (!results.containsKey(service)) results.put(service, workOut(service));
        return results.get(service);
    }

    private Result workOut(String service) {
        int start = 0;
        String given = null;
        if (needs.containsKey(service)) {
            String[] part = needs.get(service).split("\\.");
            Result giver = result(part[0]);
            if (giver.reason() != null || giver.moment() == deadline) return new Result("skipped", 0, null);
            start = giver.moment();
            given = giver.data().get(part[1]);
        }
        Answer answer = services.call(service, new ArrayList<>(wanted.get(service)), given);
        int end = start + answer.ms();
        if (end > deadline) return new Result("late", deadline, null);
        return new Result(answer.data() == null ? "failed" : null, end, answer.data());
    }
}

// One line of JSON: need.num("reads"), need.text("name"), need.list("pages"), and page.at(0).num() inside a list.
class Json {
    private final Object value;

    private Json(Object value) { this.value = value; }

    static Json read(String line) { return new Json(new Reader(line).value()); }

    boolean isNull() { return value == null; }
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

// ---- The program around your function. ----
public class Main {
    /** A value is a word or a whole number: both are handed on as text. */
    static String text(Json value) {
        try {
            return value.text();
        } catch (ClassCastException notAWord) {
            return String.valueOf(value.num());
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            Json ask = Json.read(in.readLine());
            List<String> fields = ask.list("fields").stream().map(Json::text).toList();
            Map<String, String> needs = new LinkedHashMap<>();
            ask.get("needs").map().forEach((service, field) -> needs.put(service, field.text()));
            List<String> notes = new ArrayList<>();
            Screen screen = Merger.screen(fields, needs, (int) ask.num("deadline"), (service, names, given) -> {
                List<String> sorted = new ArrayList<>(names);
                Collections.sort(sorted);
                notes.add(service + "(" + String.join(",", sorted) + (given == null ? "" : "<-" + given) + ")");
                Json fake = ask.get("services").get(service);
                Map<String, String> data = fake.get("data").isNull() ? null : new HashMap<>();
                if (data != null) for (String name : names) data.put(name, text(fake.get("data").get(name)));
                return new Answer((int) fake.num("ms"), data);
            });
            Collections.sort(notes);
            out.append("calls ").append(String.join(" ", notes)).append('\n');
            out.append(screen.ms()).append(screen.partial() ? " partial\n" : " whole\n");
            screen.data().forEach((field, value) -> {
                out.append(field).append(' ').append(value);
                if (screen.why().containsKey(field)) out.append(' ').append(screen.why().get(field));
                out.append('\n');
            });
        }
        System.out.print(out);
    }
}
