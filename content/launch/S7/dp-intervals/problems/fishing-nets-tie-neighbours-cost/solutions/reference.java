import java.io.*;
import java.util.*;

public class Main {
    static int netCost(int[] w) {
        int n = w.length;
        int[] total = new int[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + w[i];
        int[][] dp = new int[n][n];
        for (int length = 2; length <= n; length++) {
            for (int i = 0; i + length <= n; i++) {
                int j = i + length - 1;
                int split = Integer.MAX_VALUE;
                for (int k = i; k < j; k++) split = Math.min(split, dp[i][k] + dp[k + 1][j]);
                dp[i][j] = split + total[j + 1] - total[i];  // viz: block
            }
        }
        return dp[0][n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(netCost(w));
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
