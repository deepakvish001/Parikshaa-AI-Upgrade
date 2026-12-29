import java.io.*;
import java.util.*;

interface Sink {
    void write(String line);
}

interface LineFormat {
    String format(String level, String text);
}

class PlainFormat implements LineFormat {
    public String format(String level, String text) { return ""; } // TODO
}

class ShortFormat implements LineFormat {
    public String format(String level, String text) { return ""; }
}

class Logger {
    void attach(Sink sink, LineFormat format, String least) {}

    int log(String level, String text) { return 0; }
}

class RollingFile implements Sink {
    RollingFile(int limit, int keep) {}

    public void write(String line) {}

    List<List<String>> files() { return new ArrayList<>(); }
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
