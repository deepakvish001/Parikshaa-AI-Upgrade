import java.io.*;
import java.util.*;

interface Log {
    void write(String text);
}

interface Step {
    Log around(Log next);
}

class Tagged implements Log {
    Tagged(Log next, String tag) {} // TODO

    public void write(String text) {}
}

class Numbered implements Log {
    Numbered(Log next) {}

    public void write(String text) {}
}

class Short implements Log {
    Short(Log next, int limit) {}

    public void write(String text) {}
}

class Skipping implements Log {
    Skipping(Log next, String word) {}

    public void write(String text) {}
}

class LogPlan {
    void add(Step step) {}

    Log build(Log screen) { return screen; }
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
