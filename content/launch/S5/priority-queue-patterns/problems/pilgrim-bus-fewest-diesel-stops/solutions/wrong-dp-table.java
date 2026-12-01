import java.io.*;
import java.util.*;

public class Main {
    // SLOW: dp[j] = the farthest km reachable with exactly j stops. Correct, but O(n^2):
    // about 3 * 10^9 steps for 8 * 10^4 pumps.
    static int fewestStops(long dist, long fuel, long[] xs, long[] gs) {
        int n = xs.length;
        long[] dp = new long[n + 1];
        Arrays.fill(dp, -1);
        dp[0] = fuel;
        for (int i = 0; i < n; i++) {
            for (int j = i; j >= 0; j--) {
                if (dp[j] >= xs[i]) dp[j + 1] = Math.max(dp[j + 1], dp[j] + gs[i]);
            }
        }
        for (int j = 0; j <= n; j++) if (dp[j] >= dist) return j;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long dist = in.nextLong();
            long fuel = in.nextLong();
            long[] xs = new long[n];
            long[] gs = new long[n];
            for (int i = 0; i < n; i++) {
                xs[i] = in.nextLong();
                gs[i] = in.nextLong();
            }
            out.append(fewestStops(dist, fuel, xs, gs)).append('\n');
        }
        System.out.print(out);
    }
}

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
