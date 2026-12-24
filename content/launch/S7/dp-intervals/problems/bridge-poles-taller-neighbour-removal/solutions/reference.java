import java.io.*;
import java.util.*;

public class Main {
    static int removalCost(int[] h) {
        int n = h.length;
        int[][] dp = new int[n][n];
        for (int gap = 2; gap < n; gap++) {
            for (int i = 0; i + gap < n; i++) {
                int j = i + gap;
                int wall = Math.max(h[i], h[j]);
                int low = Integer.MAX_VALUE;
                for (int k = i + 1; k < j; k++) low = Math.min(low, dp[i][k] + dp[k][j] + h[k] * wall);
                dp[i][j] = low;  // viz: span
            }
        }
        return dp[0][n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = in.nextInt();
        System.out.println(removalCost(h));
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
