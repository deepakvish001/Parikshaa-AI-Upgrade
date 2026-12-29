import java.io.*;
import java.util.*;

class Page {
    final List<String> lines = new ArrayList<>();

    void add(String line) { lines.add(line); }
}

abstract class LogHandler {
    private LogHandler next = null;

    LogHandler setNext(LogHandler next) {
        this.next = next;
        return next;
    }

    int log(int level, String area, String text) {
        boolean taken = accepts(level, area);
        if (taken) write(area, text);
        int own = taken ? 1 : 0;
        if (next == null || (taken && stops())) return own;
        return own + next.log(level, area, text);
    }

    protected abstract boolean accepts(int level, String area);

    protected abstract void write(String area, String text);

    protected boolean stops() { return false; }
}

class AreaLogger extends LogHandler {
    private final String area;
    private final Page page;
    private final boolean last;
    private int level;

    AreaLogger(String area, int level, Page page, boolean last) {
        this.area = area;
        this.level = level;
        this.page = page;
        this.last = last;
    }

    void setLevel(int level) { this.level = level; }

    protected boolean accepts(int level, String area) {
        boolean fits = this.area.equals("all") || area.equals(this.area) || area.startsWith(this.area + "-");
        return fits && level >= this.level;
    }

    protected void write(String area, String text) { page.add(area + ": " + text); }

    protected boolean stops() { return last; }
}

// ---- The program around your classes. ----
class EveryNth extends LogHandler {
    private final int n;
    private final Page page;
    private int seen = 0;

    EveryNth(int n, Page page) {
        this.n = n;
        this.page = page;
    }

    protected boolean accepts(int level, String area) { return ++seen % n == 0; }

    protected void write(String area, String text) { page.add("no " + seen + " " + area); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        Map<String, LogHandler> handlers = new HashMap<>();
        Map<String, Page> pages = new HashMap<>();
        for (int q = Integer.parseInt(in.readLine().trim()); q > 0; q--) {
            String row = in.readLine().trim();
            String[] a = row.split(" ");
            switch (a[0]) {
                case "area" -> handlers.put(a[1], new AreaLogger(a[2], Integer.parseInt(a[3]),
                        pages.computeIfAbsent(a[4], k -> new Page()), a[5].equals("stop")));
                case "every" -> handlers.put(a[1], new EveryNth(Integer.parseInt(a[2]),
                        pages.computeIfAbsent(a[3], k -> new Page())));
                case "chain" -> {
                    LogHandler at = handlers.get(a[1]);
                    for (int i = 2; i < a.length; i++) at = at.setNext(handlers.get(a[i]));
                }
                case "level" -> ((AreaLogger) handlers.get(a[1])).setLevel(Integer.parseInt(a[2]));
                case "log" -> out.append(handlers.get(a[1]).log(Integer.parseInt(a[2]), a[3], row.split(" ", 5)[4])).append('\n');
                default -> {
                    List<String> lines = pages.computeIfAbsent(a[1], k -> new Page()).lines;
                    out.append(lines.isEmpty() ? "-" : String.join(" | ", lines)).append('\n');
                    lines.clear();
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
