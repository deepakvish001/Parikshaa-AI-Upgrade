import java.io.*;
import java.util.*;

class Suggestions {
    /** A count and the period in which it was right. */
    private record Count(int number, int since) {
        /** Halved once for each period since it was written down. */
        int at(int today) {
            return number >> Math.min(31, today - since);
        }
    }

    private record Ranked(String phrase, int count) {}

    private final int k, keep, period;
    private final Map<String, String> phraseOf = new HashMap<>();
    private final Map<String, Set<String>> prefixes = new HashMap<>(); // phrase -> the beginnings of its spellings
    private final Map<String, Count> counts = new HashMap<>();
    private final Set<String> blocked = new HashSet<>();
    private Map<String, List<String>> lists = new HashMap<>();

    Suggestions(int k, int keep, int period, Map<String, List<String>> spellings) {
        this.k = k;
        this.keep = keep;
        this.period = period;
        spellings.forEach((phrase, all) -> {
            Set<String> starts = new HashSet<>();
            for (String s : all) {
                phraseOf.put(s, phrase);
                for (int i = 1; i <= s.length(); i++) starts.add(s.substring(0, i));
            }
            prefixes.put(phrase, starts);
        });
    }

    void searched(int now, String spelling) {
        int today = now / period;
        String phrase = phraseOf.get(spelling);
        int before = counts.containsKey(phrase) ? counts.get(phrase).at(today) : 0;
        counts.put(phrase, new Count(before + 1, today));
    }

    void block(String phrase) {
        blocked.add(phrase);
    }

    void unblock(String phrase) {
        blocked.remove(phrase);
    }

    void build(int now) {
        List<Ranked> ranked = new ArrayList<>();
        counts.forEach((phrase, count) -> {
            int number = count.at(now / period);
            if (number > 0 && !blocked.contains(phrase)) ranked.add(new Ranked(phrase, number));
        });
        ranked.sort(Comparator.comparingInt(Ranked::count).reversed().thenComparing(Ranked::phrase));
        lists = new HashMap<>();
        for (Ranked r : ranked) {
            for (String prefix : prefixes.get(r.phrase)) {
                List<String> best = lists.computeIfAbsent(prefix, p -> new ArrayList<>());
                if (best.size() < keep) best.add(r.phrase);
            }
        }
    }

    List<String> suggest(String prefix) {
        return lists.getOrDefault(prefix, List.of()).stream().filter(p -> !blocked.contains(p)).limit(k).toList();
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int[] s = Arrays.stream(in.readLine().split(" ")).mapToInt(Integer::parseInt).toArray();
        Map<String, List<String>> spellings = new LinkedHashMap<>();
        for (int i = 0; i < s[3]; i++) {
            List<String> words = List.of(in.readLine().split(" "));
            spellings.put(words.get(0), words);
        }
        Suggestions app = new Suggestions(s[0], s[1], s[2], spellings);
        StringBuilder out = new StringBuilder();
        for (int i = 1 + s[3]; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "search" -> app.searched(Integer.parseInt(w[1]), w[2]);
                case "block" -> app.block(w[1]);
                case "unblock" -> app.unblock(w[1]);
                case "build" -> app.build(Integer.parseInt(w[1]));
                default -> {
                    List<String> found = app.suggest(w[1]);
                    out.append(found.isEmpty() ? "none" : String.join(" ", found)).append('\n');
                }
            }
        }
        System.out.print(out);
    }
}
