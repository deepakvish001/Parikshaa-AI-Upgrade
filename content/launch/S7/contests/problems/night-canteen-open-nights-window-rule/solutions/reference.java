import java.io.*;
import java.util.*;

public class Main {
    static long bestProfit(int[] v, int w, int lo, int hi) {
        int half = 1 << (w - 1);
        final long NONE = Long.MIN_VALUE;
        long[] dp = new long[half];
        java.util.Arrays.fill(dp, NONE);
        dp[0] = 0;
        for (int i = 0; i < v.length; i++) {
            long[] nw = new long[half];
            java.util.Arrays.fill(nw, NONE);
            for (int mask = 0; mask < half; mask++) {
                if (dp[mask] == NONE) continue;
                for (int bit = 0; bit < 2; bit++) {
                    int block = mask * 2 + bit;
                    int c = Integer.bitCount(block);
                    if (i >= w - 1 && (c < lo || c > hi)) continue;
                    int key = block & (half - 1);
                    nw[key] = Math.max(nw[key], dp[mask] + (bit == 1 ? v[i] : 0));
                }
            }
            dp = nw;  // viz: night
        }
        long best = NONE;
        for (long x : dp) best = Math.max(best, x);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt(), lo = in.nextInt(), hi = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(bestProfit(v, w, lo, hi));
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
