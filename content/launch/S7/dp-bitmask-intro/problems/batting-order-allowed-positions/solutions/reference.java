import java.io.*;
import java.util.*;

public class Main {
    static int countOrders(int n, String[] can) {
        int MOD = 1000000007;
        int[] dp = new int[1 << n];
        dp[0] = 1;
        for (int mask = 0; mask + 1 < (1 << n); mask++) {
            if (dp[mask] == 0) continue;
            int slot = Integer.bitCount(mask);
            for (int p = 0; p < n; p++) {
                if ((mask >> p & 1) != 0 || can[p].charAt(slot) != '1') continue;
                dp[mask | 1 << p] = (dp[mask | 1 << p] + dp[mask]) % MOD;  // viz: place
            }
        }
        return dp[(1 << n) - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] can = new String[n];
        for (int i = 0; i < n; i++) can[i] = in.next();
        System.out.println(countOrders(n, can));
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
