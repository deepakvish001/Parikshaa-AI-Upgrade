import java.io.*;
import java.util.*;

interface Sink {
    void write(String line);
}

interface LineFormat {
    String format(String level, String text);
}

class PlainFormat implements LineFormat {
    public String format(String level, String text) { return level + ": " + text; }
}

class ShortFormat implements LineFormat {
    public String format(String level, String text) {
        return Character.toUpperCase(level.charAt(0)) + " " + text;
    }
}

class Logger {
    private static final List<String> LEVELS = List.of("debug", "info", "warn", "error");

    private static class Target {
        final Sink sink;
        final LineFormat format;
        final int least;

        Target(Sink sink, LineFormat format, int least) {
            this.sink = sink;
            this.format = format;
            this.least = least;
        }
    }

    private final List<Target> targets = new ArrayList<>();

    void attach(Sink sink, LineFormat format, String least) {
        targets.add(new Target(sink, format, LEVELS.indexOf(least)));
    }

    int log(String level, String text) {
        int rank = LEVELS.indexOf(level), taken = 0;
        for (Target target : targets) {
            if (rank < target.least) continue;
            target.sink.write(target.format.format(level, text));
            taken++;
        }
        return taken;
    }
}

class RollingFile implements Sink {
    private final int limit, keep;
    private final Deque<List<String>> files = new ArrayDeque<>();
    private int size = 0;

    RollingFile(int limit, int keep) {
        this.limit = limit;
        this.keep = keep;
        files.add(new ArrayList<>());
    }

    public void write(String line) {
        if (!files.getLast().isEmpty() && size + line.length() > limit) startFile();
        files.getLast().add(line);
        size += line.length();
    }

    List<List<String>> files() {
        List<List<String>> copy = new ArrayList<>();
        for (List<String> lines : files) copy.add(new ArrayList<>(lines));
        return copy;
    }

    private void startFile() {
        files.add(new ArrayList<>());
        size = 0;
        if (files.size() > keep + 1) files.removeFirst();
    }
}

// ---- The program around your classes. ----
class Console implements Sink {
    final StringBuilder out = new StringBuilder();

    public void write(String line) { out.append("> ").append(line).append('\n'); }
}

class CountFormat implements LineFormat {
    private int calls = 0;

    public String format(String level, String text) { return "#" + ++calls + " " + text; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        Console console = new Console();
        StringBuilder out = console.out;
        Map<String, Logger> loggers = Map.of("a", new Logger(), "b", new Logger());
        Map<String, RollingFile> files = new HashMap<>();
        Map<String, LineFormat> formats =
            Map.of("plain", new PlainFormat(), "short", new ShortFormat(), "count", new CountFormat());
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String[] w = in.readLine().trim().split(" ", 4);
            switch (w[0]) {
                case "log" -> out.append(loggers.get(w[1]).log(w[2], w[3])).append('\n');
                case "attach" -> {
                    String[] look = w[3].split(" ");
                    Sink sink = w[2].equals("console") ? console : files.get(w[2]);
                    loggers.get(w[1]).attach(sink, formats.get(look[0]), look[1]);
                }
                case "file" -> files.put(w[1], new RollingFile(Integer.parseInt(w[2]), Integer.parseInt(w[3])));
                default -> {
                    List<List<String>> got = files.get(w[1]).files();
                    for (List<String> lines : got) {
                        out.append(lines.isEmpty() ? "-" : String.join(" | ", lines)).append('\n');
                        lines.clear();
                    }
                    got.clear();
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
