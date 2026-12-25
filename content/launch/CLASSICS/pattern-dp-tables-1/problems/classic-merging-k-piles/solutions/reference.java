import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total cost to get one sack, or -1.
    static long leastCost(int k, int[] sacks) {
        int n = sacks.length;
        if ((n - 1) % (k - 1) != 0) return -1;
        long[] upto = new long[n + 1];
        for (int i = 0; i < n; i++) upto[i + 1] = upto[i] + sacks[i];
        long[][] dp = new long[n][n];
        for (int len = 2; len <= n; len++) {
            for (int i = 0; i + len <= n; i++) {
                int j = i + len - 1;
                long best = Long.MAX_VALUE;
                for (int m = i; m < j; m += k - 1) {
                    long cost = dp[i][m] + dp[m + 1][j];  // viz: cut
                    if (cost < best) best = cost;
                }
                if ((len - 1) % (k - 1) == 0) best += upto[j + 1] - upto[i];
                dp[i][j] = best;  // viz: keep
            }
        }
        return dp[0][n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] sacks = new int[n];
        for (int i = 0; i < n; i++) sacks[i] = in.nextInt();
        System.out.println(leastCost(k, sacks));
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
