import java.io.*;
import java.util.*;

interface Log {
    void add(String word);
}

abstract class Build {
    private static final List<String> NAMES = List.of("fetch", "compile", "test", "pack");

    final String run() {
        List<Runnable> steps = List.of(this::fetch, this::compile, this::test, this::pack);
        String result = "ok";
        for (int i = 0; i < steps.size() && result.equals("ok"); i++) {
            if (skips(NAMES.get(i))) continue;
            try {
                steps.get(i).run();
            } catch (IllegalArgumentException e) {
                result = "failed-" + NAMES.get(i);
            }
        }
        try {
            clean();
        } catch (IllegalArgumentException e) {
            if (result.equals("ok")) result = "failed-clean";
        }
        return result;
    }

    protected boolean skips(String step) { return false; }

    protected void fetch() {}

    protected abstract void compile();

    protected void test() {}

    protected abstract void pack();

    protected void clean() {}
}

class LibraryBuild extends Build {
    private final Log log;

    LibraryBuild(Log log) { this.log = log; }

    protected void compile() { log.add("compile"); }

    protected void test() { log.add("test"); }

    protected void pack() { log.add("pack"); }

    protected void clean() { log.add("clean"); }
}

class QuickBuild extends LibraryBuild {
    QuickBuild(Log log) { super(log); }

    protected boolean skips(String step) { return step.equals("test"); }
}

// ---- The program around your classes. ----
class ScriptBuild extends Build {
    private final Log log;
    private final List<String> skipped, failing;

    ScriptBuild(Log log, String skipped, String failing) {
        this.log = log;
        this.skipped = List.of(skipped.split(","));
        this.failing = List.of(failing.split(","));
    }

    private void step(String name) {
        log.add(name);
        if (failing.contains(name)) throw new IllegalArgumentException(name);
    }

    protected boolean skips(String step) { return skipped.contains(step); }

    protected void fetch() { step("fetch"); }

    protected void compile() { step("compile"); }

    protected void test() { step("test"); }

    protected void pack() { step("pack"); }

    protected void clean() { step("clean"); }
}

class ChangedBuild extends Build {
    private final Log log;
    private final boolean fresh;
    private boolean idle = false;

    ChangedBuild(Log log, boolean fresh) {
        this.log = log;
        this.fresh = fresh;
    }

    protected boolean skips(String step) { return idle && (step.equals("test") || step.equals("pack")); }

    protected void compile() {
        log.add("compile");
        idle = !fresh;
    }

    protected void test() { log.add("test"); }

    protected void pack() { log.add("pack"); }

    protected void clean() {
        log.add("clean");
        idle = false;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        List<String> words = new ArrayList<>();
        Log log = words::add;
        Build build = null;
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "library" -> build = new LibraryBuild(log);
                case "quick" -> build = new QuickBuild(log);
                case "script" -> build = new ScriptBuild(log, in.next(), in.next());
                case "changed" -> build = new ChangedBuild(log, in.nextInt() == 1);
                default -> { }
            }
            words.clear();
            String result = build.run();
            for (String word : words) out.append(word).append(' ');
            out.append(result).append('\n');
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
