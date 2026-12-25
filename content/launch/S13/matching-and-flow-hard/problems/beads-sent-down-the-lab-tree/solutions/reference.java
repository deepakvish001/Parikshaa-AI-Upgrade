import java.io.*;
import java.util.*;

public class Main {
    // The arrays use the indexes 1..n; boss[i] < i. Return the largest number of used beads.
    static long mostBeads(int n, int[] boss, long[] make, long[] need, long[] lane) {
        long[][] rest = new long[n + 1][];
        for (int v = 0; v <= n; v++) rest[v] = new long[1];
        for (int v = n; v >= 1; v--) {
            long[] g = rest[v];
            int s = g.length;
            long[] f = new long[s + 1];
            for (int k = 0; k < s; k++) f[k] = g[k] + need[v] + lane[v] * k;
            f[s] = Long.MAX_VALUE;
            for (int k = 0; k < s; k++) f[k + 1] = Math.min(f[k + 1], g[k] + make[v]);
            rest[v] = f;  // viz: lab
            if (v > 1) {
                long[] up = rest[boss[v]];
                long[] out = new long[up.length + f.length - 1];
                Arrays.fill(out, Long.MAX_VALUE);
                for (int i = 0; i < up.length; i++)
                    for (int j = 0; j < f.length; j++)
                        out[i + j] = Math.min(out[i + j], up[i] + f[j]);
                rest[boss[v]] = out;
                rest[v] = null;
            }
        }
        long best = Long.MAX_VALUE;
        for (long x : rest[1]) best = Math.min(best, x);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] boss = new int[n + 1];
        for (int i = 2; i <= n; i++) boss[i] = in.nextInt();
        long[] make = new long[n + 1], need = new long[n + 1], lane = new long[n + 1];
        for (int i = 1; i <= n; i++) make[i] = in.nextLong();
        for (int i = 1; i <= n; i++) need[i] = in.nextLong();
        for (int i = 1; i <= n; i++) lane[i] = in.nextLong();
        System.out.println(mostBeads(n, boss, make, need, lane));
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
