import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353L;

    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    static void transform(long[] a, boolean back) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j ^= bit;
            if (i < j) {
                long s = a[i];
                a[i] = a[j];
                a[j] = s;
            }
        }
        for (int len = 2; len <= n; len <<= 1) {
            long w = power(3, (MOD - 1) / len);
            if (back) w = power(w, MOD - 2);
            long[] roots = new long[len / 2];
            roots[0] = 1;
            for (int i = 1; i < len / 2; i++) roots[i] = roots[i - 1] * w % MOD;
            for (int i = 0; i < n; i += len) {
                for (int k = 0; k < len / 2; k++) {
                    long u = a[i + k], v = a[i + k + len / 2] * roots[k] % MOD;
                    a[i + k] = (u + v) % MOD;
                    a[i + k + len / 2] = (u - v + MOD) % MOD;
                }
            }
        }
        if (back) {
            long inverse = power(n, MOD - 2);
            for (int i = 0; i < n; i++) a[i] = a[i] * inverse % MOD;
        }
    }

    static long[] times(long[] a, long[] b) {
        int size = a.length + b.length - 1;
        if (Math.min(a.length, b.length) <= 40) {
            long[] c = new long[size];
            for (int i = 0; i < a.length; i++)
                for (int j = 0; j < b.length; j++) c[i + j] = (c[i + j] + a[i] * b[j]) % MOD;
            return c;
        }
        int len = 1;
        while (len < size) len <<= 1;
        long[] p = java.util.Arrays.copyOf(a, len);
        long[] q = java.util.Arrays.copyOf(b, len);
        transform(p, false);
        transform(q, false);
        for (int i = 0; i < len; i++) p[i] = p[i] * q[i] % MOD;
        transform(p, true);
        return java.util.Arrays.copyOf(p, size);
    }

    static long[] fact, inv;

    static long choose(int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    static long countPlans(int m, int[] x, int[] y, int t) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
