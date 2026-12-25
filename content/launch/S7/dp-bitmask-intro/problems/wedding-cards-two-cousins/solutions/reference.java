import java.io.*;
import java.util.*;

public class Main {
    static int laterReturn(int n, int[][] t) {
        int INF = 1000000000;
        int size = 1 << n;
        int[][] dp = new int[size][n];
        for (int[] row : dp) Arrays.fill(row, INF);
        for (int i = 0; i < n; i++) dp[1 << i][i] = t[0][i + 1];
        int[] trip = new int[size];
        for (int mask = 1; mask < size; mask++) {
            int best = INF;
            for (int last = 0; last < n; last++) {
                int here = dp[mask][last];
                if (here == INF) continue;
                int[] row = t[last + 1];  // viz: ride
                best = Math.min(best, here + row[0]);
                for (int j = 0; j < n; j++) {
                    if ((mask >> j & 1) != 0) continue;
                    int next = mask | 1 << j;
                    dp[next][j] = Math.min(dp[next][j], here + row[j + 1]);
                }
            }
            trip[mask] = best;
        }
        int answer = INF;
        for (int m = 0; m < size; m++) answer = Math.min(answer, Math.max(trip[m], trip[size - 1 - m]));
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] t = new int[n + 1][n + 1];
        for (int i = 0; i <= n; i++)
            for (int j = 0; j <= n; j++) t[i][j] = in.nextInt();
        System.out.println(laterReturn(n, t));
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
