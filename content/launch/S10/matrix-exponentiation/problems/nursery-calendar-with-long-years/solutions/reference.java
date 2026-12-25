import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] times(long[] x, long[] y) {
        return new long[] {(x[0] * y[0] + x[1] * y[2]) % MOD, (x[0] * y[1] + x[1] * y[3]) % MOD,
            (x[2] * y[0] + x[3] * y[2]) % MOD, (x[2] * y[1] + x[3] * y[3]) % MOD};
    }

    static long[] power(long[] base, long e) {
        long[] result = {1, 0, 0, 1};
        for (; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = times(base, result);
            base = times(base, base);
        }
        return result;
    }

    static long[] monthOf(long x) {
        return new long[] {0, x % MOD, 1, 1};
    }

    static long plantsAfter(long n, long k, long d, long y, long g, long[] c) {
        long m = c.length;
        long[] year = {1, 0, 0, 1};
        for (long x : c) year = times(monthOf(x), year);  // viz: month
        long[] block = times(monthOf(d), power(year, k));
        long length = k * m + 1, rest = n % length;
        long[] all = power(block, n / length);
        all = times(power(year, rest / m), all);  // viz: jump
        for (int i = 0; i < rest % m; i++) all = times(monthOf(c[i]), all);
        y %= MOD;
        g %= MOD;
        return ((all[0] + all[2]) % MOD * y + (all[1] + all[3]) % MOD * g) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long n = in.nextLong(), k = in.nextLong(), d = in.nextLong(), y = in.nextLong(), g = in.nextLong();
        long[] c = new long[m];
        for (int i = 0; i < m; i++) c[i] = in.nextLong();
        System.out.println(plantsAfter(n, k, d, y, g, c));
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
