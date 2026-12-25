import java.io.*;
import java.util.*;

public class Main {
    static int fastestBinding(int n, int[] take, int[][] save) {
        int INF = 1000000000;
        int[] dp = new int[1 << n];
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int mask = 0; mask + 1 < (1 << n); mask++) {
            for (int i = 0; i < n; i++) {
                if ((mask >> i & 1) != 0) continue;
                int best = 0;
                for (int j = 0; j < n; j++)
                    if ((mask >> j & 1) != 0) best = Math.max(best, save[j][i]);
                int total = dp[mask] + take[i] - best;  // viz: bind
                dp[mask | 1 << i] = Math.min(dp[mask | 1 << i], total);
            }
        }
        return dp[(1 << n) - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] take = new int[n];
        for (int i = 0; i < n; i++) take[i] = in.nextInt();
        int[][] save = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) save[i][j] = in.nextInt();
        System.out.println(fastestBinding(n, take, save));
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
