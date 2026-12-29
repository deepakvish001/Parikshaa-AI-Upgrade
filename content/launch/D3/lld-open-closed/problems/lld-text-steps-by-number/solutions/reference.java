import java.io.*;
import java.util.*;

interface Step {
    int order();

    String apply(String text);
}

class HideWord implements Step {
    private final int order;
    private final String word;

    HideWord(int order, String word) {
        this.order = order;
        this.word = word;
    }

    public int order() { return order; }

    public String apply(String text) {
        String[] words = text.split(" ");
        for (int i = 0; i < words.length; i++) {
            if (words[i].equals(word)) words[i] = "*".repeat(word.length());
        }
        return String.join(" ", words);
    }
}

class KeepFirst implements Step {
    private final int order, limit;

    KeepFirst(int order, int limit) {
        this.order = order;
        this.limit = limit;
    }

    public int order() { return order; }

    public String apply(String text) {
        List<String> words = List.of(text.split(" "));
        return String.join(" ", words.subList(0, Math.min(limit, words.size())));
    }
}

class Pipeline {
    private final List<Step> steps = new ArrayList<>(); // sorted by number, equal ones in the order of adding

    void addStep(Step step) {
        steps.add(step);
        steps.sort(Comparator.comparingInt(Step::order));
    }

    String run(String text) { return runUpTo(Integer.MAX_VALUE, text); }

    String runUpTo(int order, String text) {
        for (Step step : steps) {
            if (step.order() <= order) text = step.apply(text);
        }
        return text;
    }

    int removeSteps(int order) {
        int before = steps.size();
        steps.removeIf(step -> step.order() == order);
        return before - steps.size();
    }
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
