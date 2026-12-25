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
    // g[m] is the number of all arrangements of m students; g[0] is 1. Return the answers for 1..n.
    static int[] twoGangs(int n, int[] g) {
        int[] fact = new int[n + 1], ifact = new int[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = (int) ((long) fact[i - 1] * i % M);
        ifact[n] = powerMod(fact[n], M - 2);
        for (int i = n; i > 0; i--) ifact[i - 1] = (int) ((long) ifact[i] * i % M);
        int[] egf = new int[n + 1], slope = new int[n];
        egf[0] = 1;
        for (int m = 1; m <= n; m++) {
            egf[m] = (int) ((long) g[m] * ifact[m] % M);  // viz: scale
        }
        for (int m = 1; m <= n; m++) slope[m - 1] = (int) ((long) m * egf[m] % M);
        int[] ratio = multiply(slope, seriesInverse(egf, n));
        int[] single = new int[n + 1];
        for (int m = 1; m <= n; m++) single[m] = (int) ((long) ratio[m - 1] * ifact[m] % M * fact[m - 1] % M);
        int[] square = multiply(single, single), result = new int[n];
        long half = (M + 1) / 2;
        for (int m = 1; m <= n; m++) {
            result[m - 1] = (int) (square[m] * half % M * fact[m] % M);  // viz: back
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] g = new int[n + 1];
        g[0] = 1;
        for (int i = 1; i <= n; i++) g[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : twoGangs(n, g)) out.append(x).append(' ');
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
