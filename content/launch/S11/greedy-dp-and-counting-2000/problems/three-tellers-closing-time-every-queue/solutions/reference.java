import java.io.*;
import java.util.*;

public class Main {
    static long totalClosing(int n, int m) {
        final long mod = 1000000007L;
        long[][] ways = new long[m + 1][m + 1], next = new long[m + 1][m + 1], pre = new long[m + 1][m + 1];
        ways[0][0] = 1;
        long total = 0;
        for (int step = 0; step < n; step++) {
            long gain = 0;
            for (int e = 0; e <= m; e++) {
                long run = 0;
                for (int a = 0; a + e <= m; a++) {
                    long passed = (long) a * (a + 1) / 2 + (long) a * (m - a);
                    gain = (gain + ways[e][a] * passed) % mod;
                    run = (run + ways[e][a]) % mod;
                    pre[e][a] = run;
                }
            }
            total = (total * m + gain) % mod;
            for (int e = 0; e <= m; e++) {
                for (int p = 0; p + e <= m; p++) {
                    long v = pre[e][m - e] - pre[e][p] + mod;
                    if (p >= 1) v += pre[p + e][m - p - e];
                    if (e >= 1) v += pre[p][m - p - e];
                    next[e][p] = v % mod;  // viz: customer
                }
            }
            long[][] swap = ways;
            ways = next;
            next = swap;
        }
        for (int e = 0; e <= m; e++)
            for (int a = 0; a + e <= m; a++) total = (total + ways[e][a] * (a + e)) % mod;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        System.out.println(totalClosing(n, m));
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
