import java.io.*;
import java.util.*;

public class Main {
    static int leastEffort(int[] a) {
        int n = a.length, m = 2 * n - 1;
        int[] pre = new int[m + 1];
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + a[i % n];
        int[][] dp = new int[m][m];
        for (int length = 2; length <= n; length++) {
            for (int i = 0; i + length <= m; i++) {
                int j = i + length - 1;
                int low = Integer.MAX_VALUE;
                for (int k = i; k < j; k++) {
                    int value = dp[i][k] + dp[k + 1][j] + Math.abs(2 * pre[k + 1] - pre[i] - pre[j + 1]);
                    low = Math.min(low, value);
                }
                dp[i][j] = low;  // viz: span
            }
        }
        int answer = Integer.MAX_VALUE;
        for (int i = 0; i < n; i++) answer = Math.min(answer, dp[i][i + n - 1]);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(leastEffort(a));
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
