import java.io.*;
import java.util.*;

public class Main {
    // Pole i stands at x[i] (increasing) and earns v[i]. Return the best total of a route from pole 0.
    static long bestRoute(int n, int[] x, int[] v) {
        long none = -1000000000000000000L;
        long[][] dp = new long[n][n];
        for (long[] row : dp) Arrays.fill(row, none);
        int[] q = new int[n];
        long answer = v[0];
        for (int k = 1; k < n; k++) {
            dp[0][k] = (long) v[0] + v[k];
            answer = Math.max(answer, dp[0][k]);
        }
        for (int i = 1; i < n; i++) {
            int head = 0, tail = 0, j = i - 1;
            for (int k = i + 1; k < n; k++) {
                int d = x[k] - x[i];
                while (j >= 0 && x[i] - x[j] <= d) {
                    while (tail > head && dp[q[tail - 1]][i] <= dp[j][i]) tail--;
                    q[tail++] = j--;
                }
                while (tail > head && 2L * (x[i] - x[q[head]]) < d) head++;
                if (tail > head && dp[q[head]][i] > none) {
                    dp[i][k] = dp[q[head]][i] + v[k];  // viz: span
                    answer = Math.max(answer, dp[i][k]);
                }
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n];
        int[] v = new int[n];
        for (int i = 0; i < n; i++) x[i] = in.nextInt();
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(bestRoute(n, x, v));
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
