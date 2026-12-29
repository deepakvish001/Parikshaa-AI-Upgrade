import java.io.*;
import java.util.*;

interface Log {
    void write(String text);
}

interface Step {
    Log around(Log next);
}

class Tagged implements Log {
    private final Log next;
    private final String tag;

    Tagged(Log next, String tag) {
        this.next = next;
        this.tag = tag;
    }

    public void write(String text) { next.write(tag + ":" + text); }
}

class Numbered implements Log {
    private final Log next;
    private int count = 0;

    Numbered(Log next) { this.next = next; }

    public void write(String text) {
        count++;
        next.write(count + "." + text);
    }
}

class Short implements Log {
    private final Log next;
    private final int limit;

    Short(Log next, int limit) {
        this.next = next;
        this.limit = limit;
    }

    public void write(String text) { next.write(text.substring(0, Math.min(limit, text.length()))); }
}

class Skipping implements Log {
    private final Log next;
    private final String word;

    Skipping(Log next, String word) {
        this.next = next;
        this.word = word;
    }

    public void write(String text) {
        if (!text.contains(word)) next.write(text);
    }
}

class LogPlan {
    private final List<Step> steps = new ArrayList<>();

    void add(Step step) { steps.add(step); }

    Log build(Log screen) {
        Log log = screen;
        for (int i = steps.size() - 1; i >= 0; i--) log = steps.get(i).around(log);
        return log;
    }
}

// ---- The program around your classes. ----
class Screen implements Log {
    final List<String> texts = new ArrayList<>();

    public void write(String text) { texts.add(text); }
}

class Twice implements Log {
    private final Log next;

    Twice(Log next) { this.next = next; }

    public void write(String text) {
        next.write(text);
        next.write(text);
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        LogPlan plan = new LogPlan();
        Map<String, Log> logs = new HashMap<>();
        Map<String, Screen> screens = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "tag" -> {
                    String tag = in.next();
                    plan.add(next -> new Tagged(next, tag));
                }
                case "number" -> plan.add(next -> new Numbered(next));
                case "short" -> {
                    int limit = in.nextInt();
                    plan.add(next -> new Short(next, limit));
                }
                case "skip" -> {
                    String word = in.next();
                    plan.add(next -> new Skipping(next, word));
                }
                case "twice" -> plan.add(next -> new Twice(next));
                case "clear" -> plan = new LogPlan();
                case "build" -> {
                    String x = in.next();
                    screens.put(x, new Screen());
                    logs.put(x, plan.build(screens.get(x)));
                }
                default -> {
                    String x = in.next();
                    List<String> texts = screens.get(x).texts;
                    texts.clear();
                    logs.get(x).write(in.next());
                    out.append(texts.isEmpty() ? "-" : String.join(" | ", texts)).append('\n');
                }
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
