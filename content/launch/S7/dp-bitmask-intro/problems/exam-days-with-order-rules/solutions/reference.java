import java.io.*;
import java.util.*;

public class Main {
    static int bestTimetable(int n, int[][] score, int[] before) {
        int[] dp = new int[1 << n];
        Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int mask = 0; mask + 1 < (1 << n); mask++) {
            if (dp[mask] < 0) continue;
            int day = Integer.bitCount(mask);
            for (int p = 0; p < n; p++) {
                if ((mask >> p & 1) != 0 || (before[p] & mask) != before[p]) continue;
                int total = dp[mask] + score[p][day];  // viz: hold
                dp[mask | 1 << p] = Math.max(dp[mask | 1 << p], total);
            }
        }
        return dp[(1 << n) - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] score = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) score[i][j] = in.nextInt();
        int[] before = new int[n];
        while (m-- > 0) {
            int a = in.nextInt(), b = in.nextInt();
            before[b - 1] |= 1 << (a - 1);
        }
        System.out.println(bestTimetable(n, score, before));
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
