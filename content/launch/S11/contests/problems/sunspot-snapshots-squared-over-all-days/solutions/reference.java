import java.io.*;
import java.util.*;

public class Main {
    // Sum of K*K over all 2^n sets, modulo 998244353.
    static long snapshotCost(int n, long L, long[] p) {
        final long M = 998244353;
        Arrays.sort(p);
        long[] power = new long[n + 1], ways = new long[n], order = new long[n];
        power[0] = 1;
        for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 2 % M;
        int[] after = new int[n];
        for (int i = 0, end = 0; i < n; i++) {
            while (end < n && p[end] <= p[i] + L) end++;
            after[i] = end;
        }
        long openWays = 0, openOrder = 0, total = 0;
        for (int i = 0, j = 0; i < n; i++) {
            while (p[j] + L < p[i]) {
                long space = power[after[j] - j - 1];
                openWays = (openWays + ways[j] * space) % M;
                openOrder = (openOrder + (order[j] + ways[j]) % M * space) % M;
                j++;
            }
            ways[i] = (1 + openWays) % M;
            order[i] = (1 + openOrder) % M;
            total = (total + (2 * order[i] - ways[i] + M) % M * power[n - 1 - i]) % M;  // viz: start
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long L = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        System.out.println(snapshotCost(n, L, p));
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
