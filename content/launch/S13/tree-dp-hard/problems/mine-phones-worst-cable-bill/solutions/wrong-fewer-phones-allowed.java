import java.io.*;
import java.util.*;

public class Main {
    // up[i], w[i] for i = 2..n and a[i] for i = 1..n. Return the largest profit.
    static long bestProfit(int n, int m, int[] up, long[] w, long[] a) {
        int k = 2 * m;
        long[][] dp = new long[n + 1][];
        for (int v = 1; v <= n; v++) dp[v] = new long[] {0, a[v]};
        for (int v = n; v > 1; v--) {
            long[] below = dp[v];
            dp[v] = null;
            for (int j = 0; j < below.length; j++) below[j] -= w[v] * Math.min(j, k - j);
            int p = up[v];
            long[] mine = dp[p];
            long[] out = new long[Math.min(k, below.length + mine.length - 2) + 1];
            Arrays.fill(out, Long.MIN_VALUE);
            for (int i = 0; i < mine.length; i++)
                for (int j = 0; j < below.length && i + j <= k; j++)
                    out[i + j] = Math.max(out[i + j], mine[i] + below[j]);
            dp[p] = out;  // viz: merge
        }
        long best = Long.MIN_VALUE;
        for (long x : dp[1]) best = Math.max(best, x);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n + 1], w = new long[n + 1];
        int[] up = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        for (int i = 2; i <= n; i++) {
            up[i] = in.nextInt();
            w[i] = in.nextLong();
        }
        System.out.println(bestProfit(n, m, up, w, a));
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
