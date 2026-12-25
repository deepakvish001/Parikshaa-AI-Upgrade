import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] x, long[][] y) {
        int n = x.length;
        long[][] z = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < n; k++) {
                if (x[i][k] == 0) continue;
                for (int j = 0; j < n; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
            }
        return z;
    }

    static long[][] power(long[][] base, long e) {
        long[][] result = new long[base.length][base.length];
        for (int i = 0; i < base.length; i++) result[i][i] = 1;
        for (; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = times(result, base);
            base = times(base, base);  // viz: square
        }
        return result;
    }

    // paths[i] = {u, v, w} with beds numbered from 1.
    static long bellWalks(int k, int[][] paths, long n, long m) {
        int size = 5 * k;
        long[][] step = new long[size][size];
        for (int[] p : paths) step[p[0] - 1][(p[2] - 1) * k + p[1] - 1] += 1;
        for (int i = k; i < size; i++) step[i][i - k] = 1;
        long[][] one = power(step, m), tail = power(step, n % m);
        long[][] period = new long[k][k], rest = new long[k][k];
        for (int i = 0; i < k; i++)
            for (int j = 0; j < k; j++) {
                period[i][j] = one[i][j];
                rest[i][j] = tail[i][j];
            }
        long[][] all = times(power(period, n / m), rest);
        return all[0][k - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), e = in.nextInt();
        long n = in.nextLong(), m = in.nextLong();
        int[][] paths = new int[e][3];
        for (int i = 0; i < e; i++)
            for (int j = 0; j < 3; j++) paths[i][j] = in.nextInt();
        System.out.println(bellWalks(k, paths, n, m));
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
