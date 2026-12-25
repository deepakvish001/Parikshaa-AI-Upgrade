import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static long[] s0, s1, s2;

    static void build() {
        final int L = 1000000;
        s0 = new long[L + 1];
        s1 = new long[L + 1];
        s2 = new long[L + 1];
        int[] mu = new int[L + 1];
        mu[1] = 1;
        for (int d = 1; d <= L; d++)
            for (int x = 2 * d; x <= L; x += d) mu[x] -= mu[d];
        for (int d = 1; d <= L; d++) {
            s0[d] = s0[d - 1] + mu[d];
            s1[d] = ((s1[d - 1] + (long) mu[d] * d) % MOD + MOD) % MOD;
            s2[d] = ((s2[d - 1] + (long) mu[d] * d % MOD * d) % MOD + MOD) % MOD;
        }
    }

    static long countWires(long n, long m, long k) {
        if (s0 == null) build();
        long g = k + 1;
        long axis = (n * Math.max(m - g, 0) + m * Math.max(n - g, 0)) % MOD;  // viz: axis
        long a = (n - 1) / g, b = (m - 1) / g;
        long slant = 0, end = Math.min(a, b);
        for (long d = 1; d <= end;) {
            long x = a / d, y = b / d;
            int last = (int) Math.min(a / x, b / y);
            int from = (int) d - 1;
            long t = x * (x + 1) / 2 % MOD, u = y * (y + 1) / 2 % MOD;
            long first = x * y % MOD * n % MOD * m % MOD;
            long second = g * ((x * n % MOD * u + y * m % MOD * t) % MOD) % MOD;
            long third = g * g % MOD * t % MOD * u % MOD;
            slant += first * ((s0[last] - s0[from] + MOD) % MOD) % MOD;  // viz: block
            slant -= second * ((s1[last] - s1[from] + MOD) % MOD) % MOD;
            slant += third * ((s2[last] - s2[from] + MOD) % MOD) % MOD;
            slant = (slant % MOD + MOD) % MOD;
            d = last + 1;
        }
        return (axis + 2 * slant) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            long n = in.nextLong(), m = in.nextLong(), k = in.nextLong();
            System.out.println(countWires(n, m, k));
        }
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
