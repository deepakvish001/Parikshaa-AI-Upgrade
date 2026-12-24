import java.io.*;
import java.util.*;

public class Main {
    static int lowestHeat(int[] p) {
        int m = p.length;
        int[][] dp = new int[m][m];
        for (int gap = 2; gap < m; gap++) {
            for (int i = 0; i + gap < m; i++) {
                int j = i + gap;
                int low = Integer.MAX_VALUE;
                for (int k = i + 1; k < j; k++) {
                    int value = Math.max(Math.max(dp[i][k], dp[k][j]), p[i] * p[k] * p[j]);
                    low = Math.min(low, value);
                }
                dp[i][j] = low;  // viz: span
            }
        }
        return dp[0][m - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 0; i <= n; i++) p[i] = in.nextInt();
        System.out.println(lowestHeat(p));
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
