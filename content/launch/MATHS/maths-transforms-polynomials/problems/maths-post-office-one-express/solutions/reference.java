import java.io.*;
import java.util.*;

public class Main {
    static final int M = 998244353;

    static int powerMod(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % M;
            b = b * b % M;
            e >>= 1;
        }
        return (int) r;
    }

    static void ntt(int[] a, boolean back) {
        int n = a.length;
        for (int h = back ? 1 : n / 2; h >= 1 && h < n; h = back ? h * 2 : h / 2) {
            long step = powerMod(3, back ? M - 1 - (M - 1) / (2 * h) : (M - 1) / (2 * h));
            int[] w = new int[h];
            w[0] = 1;
            for (int i = 1; i < h; i++) w[i] = (int) (w[i - 1] * step % M);
            for (int s = 0; s < n; s += 2 * h)
                for (int j = 0; j < h; j++) {
                    int u = a[s + j], v = a[s + j + h];
                    if (back) {
                        v = (int) ((long) v * w[j] % M);
                        a[s + j + h] = (u - v + M) % M;
                    } else {
                        a[s + j + h] = (int) ((long) (u - v + M) * w[j] % M);
                    }
                    a[s + j] = (u + v) % M;
                }
        }
        if (back) {
            long shrink = powerMod(n, M - 2);
            for (int i = 0; i < n; i++) a[i] = (int) (a[i] * shrink % M);
        }
    }

    // a times the already transformed hb, cyclic of length hb.length
    static int[] cyclic(int[] a, int[] hb) {
        int[] r = Arrays.copyOf(a, hb.length);
        ntt(r, false);
        for (int i = 0; i < r.length; i++) r[i] = (int) ((long) r[i] * hb[i] % M);
        ntt(r, true);
        return r;
    }

    static int[] multiply(int[] a, int[] b) {
        int need = a.length + b.length - 1, len = 1;
        while (len < need) len *= 2;
        int[] hb = Arrays.copyOf(b, len);
        ntt(hb, false);
        return Arrays.copyOf(cyclic(a, hb), need);
    }
    static int[] seriesExp(int[] given, int n) {
        int len = 1;
        while (len < n) len *= 2;
        int[] f = Arrays.copyOf(given, len);
        int[] inv = new int[len + 1];
        inv[1] = 1;
        for (int i = 2; i <= len; i++) inv[i] = (int) ((long) (M - M / i) * inv[M % i] % M);
        int[] g = new int[len], h = new int[len];
        g[0] = 1;
        h[0] = 1;
        for (int m = 1; m < n; m *= 2) {
            int[] hg = new int[2 * m], hh = new int[2 * m];
            System.arraycopy(g, 0, hg, 0, m);
            ntt(hg, false);
            int[] q = new int[m - 1], d = new int[m], e = new int[m];
            for (int i = 1; i < m; i++) q[i - 1] = (int) ((long) i * f[i] % M);
            int[] s = cyclic(q, hg);
            System.arraycopy(h, 0, hh, 0, m);
            ntt(hh, false);
            for (int i = 0; i < m; i++) d[i] = (M - s[m - 1 + i]) % M;
            int[] t = cyclic(d, hh);
            for (int k = 0; k < m; k++) e[k] = (int) ((f[m + k] - (long) t[k] * inv[m + k] % M + M) % M);
            int[] y = cyclic(e, hg);
            System.arraycopy(y, 0, g, m, m);
            if (2 * m < n) {
                int[] p = cyclic(Arrays.copyOf(g, 2 * m), hh);
                Arrays.fill(p, 0, m, 0);
                int[] z = cyclic(p, hh);
                for (int i = m; i < 2 * m; i++) h[i] = (M - z[i]) % M;
            }
        }
        return Arrays.copyOf(g, n);
    }
    // c[k] and e[k] are the ways for a bundle of k letters; place 0 is 0. Return the counts for 1..n.
    static int[] expressPost(int n, int[] c, int[] e) {
        int[] fact = new int[n + 1], ifact = new int[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = (int) ((long) fact[i - 1] * i % M);
        ifact[n] = powerMod(fact[n], M - 2);
        for (int i = n; i > 0; i--) ifact[i - 1] = (int) ((long) ifact[i] * i % M);
        int[] plain = new int[n + 1], fast = new int[n + 1];
        for (int k = 1; k <= n; k++) {
            plain[k] = (int) ((long) c[k] * ifact[k] % M);
            fast[k] = (int) ((long) e[k] * ifact[k] % M);  // viz: scale
        }
        int[] packed = seriesExp(plain, n + 1);
        int[] both = multiply(fast, packed), result = new int[n];
        for (int m = 1; m <= n; m++) {
            result[m - 1] = (int) ((long) both[m] * fact[m] % M);  // viz: back
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n + 1], e = new int[n + 1];
        for (int i = 1; i <= n; i++) c[i] = in.nextInt();
        for (int i = 1; i <= n; i++) e[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : expressPost(n, c, e)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
