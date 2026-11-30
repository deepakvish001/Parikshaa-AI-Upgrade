import java.io.*;
import java.util.*;

public class Main {
    static int[] boss;
    static int[] level;  // 0 means "not known yet"

    static int levelOf(int i) {
        // Already found once: give the stored answer, no new calls.
        if (level[i] != 0) return level[i];
        // Base case: a top boss is at level 1.
        if (boss[i] == 0) {
            level[i] = 1;  // viz: base
            return level[i];
        }
        // Leap of faith: levelOf(boss) gives the boss's level; I am one below.
        int up = levelOf(boss[i]);
        level[i] = up + 1;  // viz: fill
        return level[i];
    }

    static void solve() {
        try {
            In in = new In();
            int n = in.nextInt();
            boss = new int[n + 1];
            level = new int[n + 1];
            for (int i = 1; i <= n; i++) boss[i] = in.nextInt();
            StringBuilder out = new StringBuilder();
            int deepest = 0;
            for (int i = 1; i <= n; i++) {
                int d = levelOf(i);
                out.append(d).append(i == n ? '\n' : ' ');
                deepest = Math.max(deepest, d);
            }
            out.append(deepest).append('\n');
            System.out.print(out);
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }

    public static void main(String[] args) throws InterruptedException {
        // A boss chain can be 100000 people long, so levelOf can be 100000 frames deep.
        // The normal Java stack holds only about 10^4 such frames on many judges, so we run
        // solve() in a new thread whose stack we choose: 1 << 27 bytes = 128 MB.
        Thread t = new Thread(null, () -> solve(), "main", 1 << 27);
        t.start();
        t.join();
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
