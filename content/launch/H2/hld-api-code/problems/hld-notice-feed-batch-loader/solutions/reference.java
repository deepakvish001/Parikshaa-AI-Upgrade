import java.io.*;
import java.util.*;

record Row(String key, String name) {}

interface Fetch {
    /** The rows of the keys the register knows, or null when the whole call failed. */
    List<Row> call(List<String> keys);
}

interface Reply {
    /** answer is a name, null for a key the register does not know, or Loader.FAILED. */
    void call(String answer);
}

class Loader {
    /** The answer for each key of a call that failed. No name has a space in it. */
    static final String FAILED = "the call failed";

    private record Ask(String key, Reply reply) {}

    private final Fetch fetch;
    private final int limit;
    private List<Ask> waiting = new ArrayList<>();

    Loader(Fetch fetch, int limit) {
        this.fetch = fetch;
        this.limit = limit;
    }

    void ask(String key, Reply reply) {
        waiting.add(new Ask(key, reply));
    }

    void tick() {
        // Asks made by a reply go into the new list, that is, into the next tick.
        List<Ask> asks = waiting;
        waiting = new ArrayList<>();
        Set<String> once = new LinkedHashSet<>();
        for (Ask ask : asks) once.add(ask.key());
        List<String> keys = new ArrayList<>(once);
        Map<String, String> found = new HashMap<>();
        for (int start = 0; start < keys.size(); start += limit) {
            List<String> trip = keys.subList(start, Math.min(start + limit, keys.size()));
            List<Row> rows = fetch.call(trip);
            if (rows == null) for (String key : trip) found.put(key, FAILED);
            else for (Row row : rows) found.put(row.key(), row.name());
        }
        for (Ask ask : asks) ask.reply().call(found.get(ask.key()));
    }
}

// ---- The program around your class. ----
public class Main {
    static final Map<String, String> names = new HashMap<>();
    static final StringBuilder out = new StringBuilder();
    static int made = 0, broken = 0;

    static List<Row> fetch(List<String> keys) {
        out.append("call ").append(String.join(" ", keys)).append('\n');
        made++;
        if (made == broken) return null;
        List<Row> rows = new ArrayList<>();
        for (String key : new TreeSet<>(keys)) if (names.containsKey(key)) rows.add(new Row(key, names.get(key)));
        return rows;
    }

    /** An ask of a notice. With a second key, its reply asks for that one. */
    static void ask(Loader loader, String notice, String key, String second) {
        loader.ask(key, answer -> {
            String shown = answer == null ? "unknown" : answer.equals(Loader.FAILED) ? "failed" : answer;
            out.append(notice).append(' ').append(shown).append('\n');
            if (second != null) ask(loader, notice, second, null);
        });
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Loader loader = new Loader(Main::fetch, Integer.parseInt(in.readLine().trim()));
        for (int i = 1; i < q; i++) {
            String[] word = in.readLine().split(" ");
            switch (word[0]) {
                case "set" -> names.put(word[1], word[2]);
                case "drop" -> names.remove(word[1]);
                case "ask" -> ask(loader, word[1], word[2], word.length > 3 ? word[3] : null);
                case "fail" -> broken = Integer.parseInt(word[1]);
                default -> {
                    made = 0;
                    loader.tick();
                    broken = 0;
                }
            }
        }
        System.out.print(out);
    }
}
