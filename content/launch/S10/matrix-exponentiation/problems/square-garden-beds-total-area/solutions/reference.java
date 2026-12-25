import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] x, long[][] y) {
        long[][] z = new long[4][4];
        for (int i = 0; i < 4; i++)
            for (int k = 0; k < 4; k++)
                for (int j = 0; j < 4; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
        return z;
    }

    static long totalArea(long n, long a, long b, long p, long q) {
        a %= MOD;
        b %= MOD;
        p %= MOD;
        q %= MOD;
        if (n == 1) return a * a % MOD;
        long pp = p * p % MOD, qq = q * q % MOD;
        long cross = 2 * p % MOD * q % MOD;
        long[][] step = {{pp, qq, cross, 0}, {1, 0, 0, 0}, {p, 0, q, 0}, {pp, qq, cross, 1}};
        long[] state = {b * b % MOD, a * a % MOD, a * b % MOD, (a * a + b * b) % MOD};
        for (long e = n - 2; e > 0; e >>= 1) {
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
        long n = in.nextLong();
        long a = in.nextLong(), b = in.nextLong(), p = in.nextLong(), q = in.nextLong();
        System.out.println(totalArea(n, a, b, p, q));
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
