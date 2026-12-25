import java.io.*;
import java.util.*;

public class Main {
    static int countPlans(int n, int k, int lo, int hi) {
        final long mod = 1000000007L;
        int[][] ways = new int[n + 1][n + 1];
        int[] total = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            for (int len = lo; len <= hi && len <= i; len++) {
                long now = k;
                if (len < i) {
                    long before = (total[i - len] - ways[i - len][len] + mod) % mod;
                    now = before * (k - 1) % mod;
                }
                ways[i][len] = (int) now;
                total[i] = (int) ((total[i] + now) % mod); // viz: add
            }
        }
        return total[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int lo = in.nextInt();
        int hi = in.nextInt();
        System.out.println(countPlans(n, k, lo, hi));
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
