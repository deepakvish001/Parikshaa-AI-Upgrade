import java.io.*;
import java.util.*;

public class Main {
    static int shortestTrip(int n, int[][] t) {
        int INF = 1000000000;
        int[][] dp = new int[1 << n][n];
        for (int[] row : dp) Arrays.fill(row, INF);
        for (int i = 0; i < n; i++) dp[1 << i][i] = t[0][i + 1];
        for (int mask = 1; mask < (1 << n); mask++) {
            for (int last = 0; last < n; last++) {
                int here = dp[mask][last];
                if (here == INF) continue;
                int[] row = t[last + 1];  // viz: stand
                for (int j = 0; j < n; j++) {
                    if ((mask >> j & 1) != 0) continue;
                    int next = mask | 1 << j;
                    dp[next][j] = Math.min(dp[next][j], here + row[j + 1]);
                }
            }
        }
        int best = INF;
        for (int x : dp[(1 << n) - 1]) best = Math.min(best, x);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] t = new int[n + 1][n + 1];
        for (int i = 0; i <= n; i++)
            for (int j = 0; j <= n; j++) t[i][j] = in.nextInt();
        System.out.println(shortestTrip(n, t));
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
