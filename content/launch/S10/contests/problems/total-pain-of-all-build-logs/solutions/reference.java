import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] matmul(long[][] x, long[][] y) {
        long[][] z = new long[x.length][y[0].length];
        for (int i = 0; i < x.length; i++)
            for (int m = 0; m < y.length; m++) {
                if (x[i][m] == 0) continue;
                for (int j = 0; j < y[0].length; j++) z[i][j] = (z[i][j] + x[i][m] * y[m][j]) % MOD;
            }
        return z;
    }

    static int releasePain(long n, int k) {
        int size = 3 * (k + 1);
        long[][] step = new long[size][size];
        long[][] vec = new long[1][size];
        vec[0][0] = 1;
        for (int s = 0; s <= k; s++) {
            for (int j = 0; j < 3; j++) step[3 * s + j][j] = 1;
            if (s < k) {
                int t = 3 * (s + 1);
                step[3 * s][t] = step[3 * s][t + 1] = step[3 * s][t + 2] = 1;
                step[3 * s + 1][t + 1] = 1;
                step[3 * s + 1][t + 2] = 2;
                step[3 * s + 2][t + 2] = 1;  // viz: build
            }
        }
        while (n > 0) {
            if ((n & 1) == 1) vec = matmul(vec, step);
            step = matmul(step, step);
            n >>= 1;  // viz: bit
        }
        long total = 0;
        for (int s = 0; s <= k; s++) total = (total + vec[0][3 * s + 2]) % MOD;
        return (int) total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int k = in.nextInt();
        System.out.println(releasePain(n, k));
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
