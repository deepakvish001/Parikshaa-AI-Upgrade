import java.io.*;
import java.util.*;

public class Main {
    // v: the pays in the order the orders arrive. Return the largest total.
    static long bestEarning(int[] v) {
        final int top = 30;
        long[] dp = new long[top + 1];
        Arrays.fill(dp, -1);
        dp[0] = 0;
        long[] nw = new long[top + 1];
        for (int pay : v) {
            Arrays.fill(nw, -1);
            for (int t = 0; t <= top; t++) {
                if (dp[t] < 0) continue;
                int down = t > 0 ? t - 1 : 0;
                nw[down] = Math.max(nw[down], dp[t]);
                if (t < top) nw[t + 1] = Math.max(nw[t + 1], dp[t] + (pay >> t));
            }
            long[] old = dp; dp = nw; nw = old;  // viz: order
        }
        long best = 0;
        for (long x : dp) best = Math.max(best, x);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(bestEarning(v));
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
