import java.io.*;
import java.util.*;

public class Main {
    static int calmestTable(int n, int[][] q) {
        int INF = 2000000000;
        int[][] dp = new int[1 << n][n];
        for (int[] row : dp) Arrays.fill(row, INF);
        dp[1][0] = 0;
        for (int mask = 1; mask < (1 << n); mask += 2) {
            for (int last = 0; last < n; last++) {
                int here = dp[mask][last];
                if (here == INF) continue;
                int[] row = q[last];  // viz: seat
                for (int j = 0; j < n; j++) {
                    if ((mask >> j & 1) != 0) continue;
                    int next = mask | 1 << j;
                    dp[next][j] = Math.min(dp[next][j], Math.max(here, row[j]));
                }
            }
        }
        int best = INF;
        for (int last = 1; last < n; last++)
            best = Math.min(best, Math.max(dp[(1 << n) - 1][last], q[last][0]));
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] q = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) q[i][j] = in.nextInt();
        System.out.println(calmestTable(n, q));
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
