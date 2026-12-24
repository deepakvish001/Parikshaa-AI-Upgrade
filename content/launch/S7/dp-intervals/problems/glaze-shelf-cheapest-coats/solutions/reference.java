import java.io.*;
import java.util.*;

public class Main {
    static int glazeCost(String s, int[] w) {
        int n = s.length();
        // dp[i][j]: cost of pots i .. j-1
        int[][] dp = new int[n + 1][n + 1];
        for (int i = n - 1; i >= 0; i--) {
            for (int j = i; j < n; j++) {
                int low = dp[i][j] + w[s.charAt(j) - 'a'];
                for (int k = i; k < j; k++)
                    if (s.charAt(k) == s.charAt(j)) low = Math.min(low, dp[i][k + 1] + dp[k + 1][j]);
                dp[i][j + 1] = low;  // viz: pot
            }
        }
        return dp[0][n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int[] w = new int[5];
        for (int i = 0; i < 5; i++) w[i] = in.nextInt();
        System.out.println(glazeCost(s, w));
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
