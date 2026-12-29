import java.io.*;
import java.util.*;

interface Step {
    int order();

    String apply(String text);
}

class HideWord implements Step {
    HideWord(int order, String word) {} // TODO
    public int order() { return 0; }
    public String apply(String text) { return ""; }
}

class KeepFirst implements Step {
    KeepFirst(int order, int limit) {}
    public int order() { return 0; }
    public String apply(String text) { return ""; }
}

class Pipeline {
    void addStep(Step step) {} // there is no place for it yet
    String run(String text) {
        List<String> words = new ArrayList<>();
        for (String word : text.split(" ")) words.add(word.equals("secret") ? "******" : word);
        return String.join(" ", words.subList(0, Math.min(8, words.size())));
    }

    String runUpTo(int order, String text) { return run(text); }
    int removeSteps(int order) { return 0; }
}

// ---- The program around your classes. ----
class FlipWords implements Step {
    private final int order;

    FlipWords(int order) { this.order = order; }

    public int order() { return order; }

    public String apply(String text) {
        List<String> words = new ArrayList<>(List.of(text.split(" ")));
        Collections.reverse(words);
        return String.join(" ", words);
    }
}

class CountWords implements Step {
    private final int order;

    CountWords(int order) { this.order = order; }

    public int order() { return order; }

    public String apply(String text) { return text + " " + text.split(" ").length; }
}

public class Main {
    static String text(In in) throws IOException {
        StringJoiner words = new StringJoiner(" ");
        for (int k = in.nextInt(); k > 0; k--) words.add(in.next());
        return words.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Pipeline pipeline = new Pipeline();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "new" -> pipeline = new Pipeline();
                case "hide" -> pipeline.addStep(new HideWord(in.nextInt(), in.next()));
                case "keep" -> pipeline.addStep(new KeepFirst(in.nextInt(), in.nextInt()));
                case "flip" -> pipeline.addStep(new FlipWords(in.nextInt()));
                case "count" -> pipeline.addStep(new CountWords(in.nextInt()));
                case "remove" -> out.append(pipeline.removeSteps(in.nextInt())).append('\n');
                case "run" -> out.append(pipeline.run(text(in))).append('\n');
                default -> out.append(pipeline.runUpTo(in.nextInt(), text(in))).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
