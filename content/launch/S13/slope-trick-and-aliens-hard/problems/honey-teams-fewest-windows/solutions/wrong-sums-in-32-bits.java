import java.io.*;
import java.util.*;

public class Main {
    // Best score with this fee and, on a tie, the most teams.
    static long[] plan(int n, int width, long[] pre, long fee) {
        final long base = 1 << 17;
        long[] dp = new long[n + 1];
        for (int i = width; i <= n; i++) {
            long take = dp[i - width] + (pre[i] - pre[i - width] - fee) * base + 1;
            dp[i] = Math.max(dp[i - 1], take);
        }
        return new long[] {dp[n] / base, dp[n] % base};
    }

    // Return the smallest number of teams that brings at least need kg, or -1.
    static int fewestTeams(int n, int width, long need, int[] kilos) {
        long[] pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = (int) pre[i] + kilos[i];
        if (plan(n, width, pre, 0)[0] < need) return -1;
        long lo = 1, hi = 1;
        for (int i = width; i <= n; i++) hi = Math.max(hi, pre[i] - pre[i - width] + 1);
        while (hi - lo > 1) {
            long fee = (lo + hi) / 2;
            long[] got = plan(n, width, pre, fee);
            long honey = got[0] + fee * got[1];  // viz: try
            if (honey >= need) lo = fee;
            else hi = fee;
        }
        long score = plan(n, width, pre, lo)[0];
        return (int) ((need - score + lo - 1) / lo);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), width = in.nextInt();
        long need = in.nextLong();
        int[] kilos = new int[n];
        for (int i = 0; i < n; i++) kilos[i] = in.nextInt();
        System.out.println(fewestTeams(n, width, need, kilos));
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
