import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the pages of chapter i. Return the splits with non-decreasing volume sizes mod 1000000007.
    static int countSplits(int[] p) {
        long mod = 1000000007;
        int n = p.length;
        long[] total = new long[n + 1];
        for (int i = 0; i < n; i++) total[i + 1] = total[i] + p[i];
        int[][] dp = new int[n][n + 1];
        for (int i = 1; i <= n; i++) dp[0][i] = 1;
        for (int j = 1; j < n; j++) {
            int start = j;
            long run = 0;
            for (int i = j + 1; i <= n; i++) {
                long limit = 2 * total[j] - total[i];
                while (start > 0 && total[start - 1] >= limit) {
                    start--;
                    run = (run + dp[start][j]) % mod;
                }
                dp[j][i] = (int) run;  // viz: cell
            }
        }
        long answer = 0;
        for (int j = 0; j < n; j++) answer = (answer + dp[j][n]) % mod;
        return (int) answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(countSplits(p));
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
