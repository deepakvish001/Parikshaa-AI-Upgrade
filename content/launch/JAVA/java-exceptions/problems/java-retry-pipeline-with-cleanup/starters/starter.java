import java.io.*;
import java.util.*;

// Write Glitch, Jam, Broken, SceneFailed and Take here.
class SceneFailed extends Exception {
    int step;
    int tries;
}

public class Main {
    static int shoot(String[] scripts, int limit, StringBuilder log) throws SceneFailed {
        // TODO: your code here
        return 0;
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
