import java.io.*;
import java.util.*;

class Suggestions {
    Suggestions(int k, int keep, int period, Map<String, List<String>> spellings) {
        // TODO: the settings, the counts, the lists
    }

    void searched(int now, String spelling) {
    }

    void block(String phrase) {
    }

    void unblock(String phrase) {
    }

    void build(int now) {
    }

    List<String> suggest(String prefix) {
        return List.of();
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
