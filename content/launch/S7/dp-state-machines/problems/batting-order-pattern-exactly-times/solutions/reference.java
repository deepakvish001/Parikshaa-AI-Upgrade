import java.io.*;
import java.util.*;

public class Main {
    static int countOrders(int n, int k, String p) {
        int mod = 1000000007;
        int m = p.length();
        int[][] to = new int[m][2];
        int[][] hit = new int[m][2];
        for (int s = 0; s < m; s++) {
            for (int c = 0; c < 2; c++) {
                String t = p.substring(0, s) + "LR".charAt(c);
                hit[s][c] = t.equals(p) ? 1 : 0;
                int len = Math.min(t.length(), m - 1);
                while (!p.startsWith(t.substring(t.length() - len))) len--;
                to[s][c] = len;
            }
        }
        int[][] dp = new int[m][k + 1];
        dp[0][0] = 1;
        for (int position = 0; position < n; position++) {
            int[][] next = new int[m][k + 1];
            for (int s = 0; s < m; s++) {
                for (int c = 0; c < 2; c++) {
                    for (int j = hit[s][c]; j <= k; j++) {
                        next[to[s][c]][j] = (next[to[s][c]][j] + dp[s][j - hit[s][c]]) % mod;
                    }
                }
            }
            dp = next;  // viz: place
        }
        long total = 0;
        for (int s = 0; s < m; s++) total += dp[s][k];
        return (int) (total % mod);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        String p = in.next();
        System.out.println(countOrders(n, k, p));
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
