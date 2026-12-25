import java.io.*;
import java.util.*;

public class Main {
    static long bestFestival(int n, int walk, int[][] joy) {
        long none = -1000000000000L;
        long[][] dp = new long[8][3];
        for (long[] row : dp) Arrays.fill(row, none);
        for (int h = 0; h < 3; h++) dp[1 << h][h] = joy[0][h];
        for (int i = 1; i < n; i++) {
            long[][] next = new long[8][3];
            for (long[] row : next) Arrays.fill(row, none);
            for (int h = 0; h < 3; h++) {
                for (int mask = 1; mask < 8; mask++) {
                    for (int from = 0; from < 3; from++) {
                        long value = dp[mask][from] - (from != h ? walk : 0) + joy[i][h];
                        next[mask | (1 << h)][h] = Math.max(next[mask | (1 << h)][h], value);  // viz: hall
                    }
                }
            }
            dp = next;
        }
        return Math.max(dp[7][0], Math.max(dp[7][1], dp[7][2]));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int walk = in.nextInt();
        int[][] joy = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int h = 0; h < 3; h++) joy[i][h] = in.nextInt();
        System.out.println(bestFestival(n, walk, joy));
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
