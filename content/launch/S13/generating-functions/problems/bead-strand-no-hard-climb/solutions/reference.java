import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static void ntt(long[] a, boolean back) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j ^= bit;
            if (i < j) {
                long t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
        }
        long[] root = new long[Math.max(1, n / 2)];
        for (int len = 2; len <= n; len <<= 1) {
            int half = len / 2;
            long w = power(3, (MOD - 1) / len);
            if (back) w = power(w, MOD - 2);
            root[0] = 1;
            for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
            for (int s = 0; s < n; s += len)
                for (int i = 0; i < half; i++) {
                    long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                    a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                    a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
                }
        }
        if (back) {
            long f = power(n, MOD - 2);
            for (int i = 0; i < n; i++) a[i] = a[i] * f % MOD;
        }
    }

    static long[] multiply(long[] a, long[] b, int keep) {
        int n = 1, need = a.length + b.length - 1;
        while (n < need) n <<= 1;
        long[] x = Arrays.copyOf(a, n), y = Arrays.copyOf(b, n);
        ntt(x, false);
        ntt(y, false);
        for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % MOD;
        ntt(x, true);
        return Arrays.copyOf(x, keep);
    }

    // 1 / a(x), the first n terms; the known part doubles each time.
    static long[] inverse(long[] a, int n) {
        long[] out = {power(a[0], MOD - 2)};
        while (out.length < n) {
            int have = out.length, keep = Math.min(2 * have, n);
            long[] fix = Arrays.copyOfRange(multiply(Arrays.copyOf(a, keep), out, keep), have, keep);
            for (int i = 0; i < fix.length; i++) fix[i] = (MOD - fix[i]) % MOD;
            long[] more = multiply(out, fix, keep - have);
            out = Arrays.copyOf(out, keep);
            System.arraycopy(more, 0, out, have, keep - have);
        }
        return out;
    }

    // The first keep coefficients of the product of (1 + c * x) over shades[l..r).
    static long[] climbing(long[] shades, int l, int r, int keep) {
        if (r - l <= 32) {
            long[] p = new long[r - l + 1];
            p[0] = 1;
            for (int i = l; i < r; i++)
                for (int j = i - l + 1; j > 0; j--) p[j] = (p[j] + shades[i] % MOD * p[j - 1]) % MOD;
            return p.length > keep ? Arrays.copyOf(p, keep) : p;
        }
        int mid = (l + r) / 2;
        long[] a = climbing(shades, l, mid, keep), b = climbing(shades, mid, r, keep);
        return multiply(a, b, Math.min(keep, a.length + b.length - 1));
    }

    // shades[i] is the number of shades of level i + 1. Return the number of strands that do not break.
    static long countStrands(int n, int k, long[] shades) {
        long[] climb = climbing(shades, 0, shades.length, n + 1);
        long[] signed = new long[n + 1];
        for (int j = 0; j <= n; j++) {
            long e = j < climb.length ? climb[j] : 0;
            if (j % k > 1) e = 0;
            signed[j] = j % k == 1 ? (MOD - e) % MOD : e;  // viz: sign
        }
        return inverse(signed, n + 1)[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        long[] shades = new long[m];
        for (int i = 0; i < m; i++) shades[i] = in.nextLong();
        System.out.println(countStrands(n, k, shades));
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
