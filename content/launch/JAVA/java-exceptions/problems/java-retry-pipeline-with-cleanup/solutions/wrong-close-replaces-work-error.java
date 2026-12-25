import java.io.*;
import java.util.*;

class Glitch extends Exception {
    Glitch() {
        super("glitch");
    }
}

class Jam extends Exception {
    Jam() {
        super("jam");
    }
}

class Broken extends Exception {
    Broken() {
        super("broken");
    }
}

class SceneFailed extends Exception {
    final int step;
    final int tries;

    SceneFailed(int step, int tries, Exception cause) {
        super(cause);
        this.step = step;
        this.tries = tries;
    }
}

class Take implements AutoCloseable {
    private final int step;
    private final char letter;
    private final StringBuilder log;

    Take(int step, char letter, StringBuilder log) {
        this.step = step;
        this.letter = letter;
        this.log = log;
        log.append('o').append(step).append(' ');
    }

    void work() throws Glitch, Broken {
        if (letter == 'g' || letter == 'b') throw new Glitch();
        if (letter == 'x') throw new Broken();
    }

    @Override
    public void close() throws Jam {
        log.append('c').append(step).append(' ');
        if (letter == 'j' || letter == 'b') throw new Jam();
    }
}

public class Main {
    static int shoot(String[] scripts, int limit, StringBuilder log) throws SceneFailed {
        int total = 0;
        for (int step = 1; step <= scripts.length; step++) {
            String script = scripts[step - 1];
            Exception last = null;
            int tries = 0;
            boolean passed = false;
            while (!passed && tries < limit) {
                char letter = tries < script.length() ? script.charAt(tries) : 'o';
                tries++;
                total++;
                Take take = new Take(step, letter, log);
                try {
                    try {
                        take.work();
                    } finally {
                        take.close();
                    }
                } catch (Glitch | Jam e) {
                    last = e;
                    continue;
                } catch (Broken e) {
                    last = e;
                    break;
                }
                passed = true;
            }
            if (!passed) {
                for (int i = step - 1; i >= 1; i--) log.append('u').append(i).append(' ');
                throw new SceneFailed(step, tries, last);
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int s = in.nextInt();
            int limit = in.nextInt();
            String[] scripts = new String[s];
            for (int i = 0; i < s; i++) scripts[i] = in.next();
            StringBuilder log = new StringBuilder();
            String result;
            try {
                result = "DONE takes=" + shoot(scripts, limit, log);
            } catch (SceneFailed e) {
                Throwable cause = e.getCause();
                result = "FAILED step=" + e.step + " tries=" + e.tries + " reason=" + cause.getMessage()
                        + " extra=" + cause.getSuppressed().length;
            }
            out.append(log.toString().trim()).append('\n').append(result).append('\n');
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
