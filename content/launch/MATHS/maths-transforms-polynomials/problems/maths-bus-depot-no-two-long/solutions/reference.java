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
    static int[] seriesInverse(int[] f, int n) {
        int[] g = new int[2 * n + 2];
        g[0] = powerMod(f[0], M - 2);
        for (int m = 1; m < n; m *= 2) {
            int[] hg = new int[2 * m];
            System.arraycopy(g, 0, hg, 0, m);
            ntt(hg, false);
            int[] p = cyclic(Arrays.copyOf(f, 2 * m), hg);
            Arrays.fill(p, 0, m, 0);
            int[] e = cyclic(p, hg);
            if (g.length < 2 * m) g = Arrays.copyOf(g, 2 * m);
            for (int i = m; i < 2 * m; i++) g[i] = (M - e[i]) % M;
        }
        return Arrays.copyOf(g, n);
    }
    // a[L] trips take L hours; a[0] is 0. Return the counts for 1..n modulo 998244353.
    static int[] timetables(int n, int t, int[] a) {
        int[] shorter = new int[n + 1], later = new int[n + 1];
        for (int i = 1; i <= n; i++) (i <= t ? shorter : later)[i] = a[i];
        later[0] = 1;
        int[] both = multiply(shorter, later);
        int[] den = new int[n + 1];
        den[0] = 1;
        for (int i = 1; i <= n; i++) {
            den[i] = (M - both[i]) % M;  // viz: den
        }
        int[] total = multiply(later, seriesInverse(den, n + 1));
        return Arrays.copyOfRange(total, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), t = in.nextInt();
        int[] a = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : timetables(n, t, a)) out.append(x).append(' ');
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
