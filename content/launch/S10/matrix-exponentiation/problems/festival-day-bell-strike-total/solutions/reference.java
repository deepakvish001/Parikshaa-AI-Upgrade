import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] x, long[][] y) {
        int size = x.length;
        long[][] z = new long[size][size];
        for (int i = 0; i < size; i++)
            for (int k = 0; k < size; k++)
                for (int j = 0; j < size; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
        return z;
    }

    static long[][] power(long[][] base, long e) {
        long[][] result = new long[base.length][base.length];
        for (int i = 0; i < base.length; i++) result[i][i] = 1;
        for (; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = times(result, base);
            base = times(base, base);
        }
        return result;
    }

    static long festivalTotal(long x, long y, long p, long q, long f, long g, long c) {
        long[][] day = {{p % MOD, q % MOD}, {1, 0}};
        long[][] start = power(day, f - 1);
        long[][] jump = power(day, g);
        long[][] step = {{jump[0][0], jump[0][1], 0, 0}, {jump[1][0], jump[1][1], 0, 0}, {1, 0, 1, 0}, {0, 1, 0, 1}};
        long[] state = new long[4];
        for (int i = 0; i < 2; i++) state[i] = (start[i][0] * (y % MOD) + start[i][1] * (x % MOD)) % MOD;
        for (long e = c; e > 0; e >>= 1) {
            if ((e & 1) == 1) {
                long[] out = new long[4];
                for (int i = 0; i < 4; i++) {
                    for (int j = 0; j < 4; j++) out[i] = (out[i] + step[i][j] * state[j]) % MOD;  // viz: row
                }
                state = out;
            }
            step = times(step, step);
        }
        return state[3];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long x = in.nextLong(), y = in.nextLong(), p = in.nextLong(), q = in.nextLong();
        long f = in.nextLong(), g = in.nextLong(), c = in.nextLong();
        System.out.println(festivalTotal(x, y, p, q, f, g, c));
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
