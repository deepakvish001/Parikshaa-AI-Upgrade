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

    static long budsOnDay(long n, long a, long b, long p, long q, long r, long s) {
        if (n == 1) return a % MOD;
        long[][] step = {{p % MOD, q % MOD, r % MOD, (r + s) % MOD}, {1, 0, 0, 0}, {0, 0, 1, 1}, {0, 0, 0, 1}};
        long[] state = {b % MOD, a % MOD, 2, 1};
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
        return state[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long a = in.nextLong(), b = in.nextLong(), p = in.nextLong(), q = in.nextLong();
        long r = in.nextLong(), s = in.nextLong();
        System.out.println(budsOnDay(n, a, b, p, q, r, s));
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
