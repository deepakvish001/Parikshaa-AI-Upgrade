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

    // A matrix is its four entries in the order 00, 01, 10, 11.
    static long[][] join(long[][] high, long[][] low, int levels) {
        int n = 1;
        while (n < levels + 2) n <<= 1;
        long[][] h = new long[4][], w = new long[4][], out = new long[4][];
        for (int k = 0; k < 4; k++) {
            h[k] = Arrays.copyOf(high[k], n);
            w[k] = Arrays.copyOf(low[k], n);
            ntt(h[k], false);
            ntt(w[k], false);
        }
        for (int k = 0; k < 4; k++) {
            int i = k & 2, j = k & 1;
            long[] x = new long[n];
            for (int t = 0; t < n; t++) x[t] = (h[i][t] * w[j][t] + h[i + 1][t] * w[2 + j][t]) % MOD;
            ntt(x, true);
            out[k] = Arrays.copyOf(x, levels + 2);
        }
        return out;
    }

    // Entry 00 of the result is the determinant of I - xT for the levels l..r-1.
    static long[][] product(long[] stay, long[] both, int l, int r) {
        if (r - l <= 32) {
            int size = r - l + 2;
            long[][] m = new long[4][size];
            m[0][0] = m[3][0] = 1;
            for (int i = l; i < r; i++) {
                long a = (MOD - stay[i]) % MOD, b = (MOD - both[i]) % MOD;  // viz: level
                for (int j = 0; j < 2; j++) {
                    long[] top = m[j].clone();
                    for (int t = 1; t < size; t++) {
                        m[j][t] = (m[j][t] + a * top[t - 1]) % MOD;
                        if (t > 1) m[j][t] = (m[j][t] + b * m[2 + j][t - 2]) % MOD;
                    }
                    m[2 + j] = top;
                }
            }
            return m;
        }
        int mid = (l + r) / 2;
        return join(product(stay, both, mid, r), product(stay, both, l, mid), r - l);
    }

    // stay[i], up[i], down[i] belong to level i + 1. Return the number of histories.
    static long countHistories(int n, int s, int e, long[] stay, long[] up, long[] down) {
        int m = stay.length, lo = Math.min(s, e) - 1, hi = Math.max(s, e) - 1;
        n -= hi - lo;
        if (n < 0) return 0;
        long direct = 1;
        for (int i = lo; i < hi; i++) direct = direct * (s < e ? up[i] : down[i]) % MOD;
        long[] both = new long[m], level = new long[m];
        for (int i = 0; i < m; i++) level[i] = stay[i] % MOD;
        for (int i = 1; i < m; i++) both[i] = (up[i - 1] % MOD) * (down[i - 1] % MOD) % MOD;
        long[][] below = product(level, both, 0, lo), middle = product(level, both, lo, hi + 1);
        long[][] above = product(level, both, hi + 1, m);
        long[] q = join(above, join(middle, below, hi + 1), m)[0];
        long[] p = multiply(below[0], above[0], m + 1);
        for (int i = 0; i <= m; i++) p[i] = p[i] * direct % MOD;
        int size = 1;
        while (size < 2 * m + 2) size <<= 1;
        while (n > 0) {
            q = Arrays.copyOf(Arrays.copyOf(q, m + 1), size);
            p = Arrays.copyOf(Arrays.copyOf(p, m + 1), size);
            long[] flip = q.clone();
            for (int i = 1; i <= m; i += 2) flip[i] = (MOD - flip[i]) % MOD;
            ntt(p, false);
            ntt(q, false);
            ntt(flip, false);
            for (int i = 0; i < size; i++) {
                p[i] = p[i] * flip[i] % MOD;
                q[i] = q[i] * flip[i] % MOD;
            }
            ntt(p, true);
            ntt(q, true);
            for (int i = 0; i <= m; i++) {
                p[i] = p[2 * i + n % 2];
                q[i] = q[2 * i];
            }
            n /= 2;  // viz: halve
        }
        return p[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), s = in.nextInt(), e = in.nextInt();
        long[] stay = new long[m], up = new long[m - 1], down = new long[m - 1];
        for (int i = 0; i < m; i++) stay[i] = in.nextLong();
        for (int i = 0; i < m - 1; i++) up[i] = in.nextLong();
        for (int i = 0; i < m - 1; i++) down[i] = in.nextLong();
        System.out.println(countHistories(n, s, e, stay, up, down));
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
