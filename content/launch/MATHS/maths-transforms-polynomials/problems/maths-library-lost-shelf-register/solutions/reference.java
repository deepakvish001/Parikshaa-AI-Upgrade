import java.io.*;
import java.util.*;

public class Main {
    static final int P = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % P)
            if ((e & 1) == 1) r = r * b % P;
        return r;
    }

    static void ntt(int[] a, boolean back) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j |= bit;
            if (i < j) { int t = a[i]; a[i] = a[j]; a[j] = t; }
        }
        int[] w = new int[n / 2 + 1];
        for (int half = 1; half < n; half *= 2) {
            long step = power(3, (P - 1) / (2 * half));
            if (back) step = power(step, P - 2);
            w[0] = 1;
            for (int i = 1; i < half; i++) w[i] = (int) (w[i - 1] * step % P);
            for (int s = 0; s < n; s += 2 * half)
                for (int i = 0; i < half; i++) {
                    int u = a[s + i], v = (int) ((long) a[s + half + i] * w[i] % P);
                    a[s + i] = u >= P - v ? u - (P - v) : u + v;
                    a[s + half + i] = u >= v ? u - v : u - v + P;
                }
        }
    }

    static int[] multiply(int[] x, int[] y) {
        if (x.length == 0 || y.length == 0) return new int[0];
        int out = x.length + y.length - 1, n = 1;
        while (n < out) n *= 2;
        int[] a = Arrays.copyOf(x, n), b = Arrays.copyOf(y, n);
        ntt(a, false);
        ntt(b, false);
        long scale = power(n, P - 2);
        for (int i = 0; i < n; i++) a[i] = (int) ((long) a[i] * b[i] % P * scale % P);
        ntt(a, true);
        return Arrays.copyOf(a, out);
    }

    static int[] seriesInverse(int[] a, int n) {
        if (n == 0) return new int[0];
        int[] g = {(int) power(a[0], P - 2)};
        int m = 1;
        while (m < n) {
            m = Math.min(2 * m, n);
            int[] t = Arrays.copyOf(multiply(Arrays.copyOf(a, Math.min(m, a.length)), g), m);
            for (int i = 0; i < m; i++) t[i] = (P - t[i]) % P;
            t[0] = (t[0] + 2) % P;
            g = Arrays.copyOf(multiply(g, t), m);
        }
        return g;
    }

    // the smaller square root of x modulo P, or -1
    static long squareRoot(long x) {
        if (power(x, (P - 1) / 2) != 1) return -1;
        int m = 23;
        long c = power(3, 119), t = power(x, 119), r = power(x, 60);
        while (t != 1) {
            int i = 0;
            for (long u = t; u != 1; u = u * u % P) i++;
            long b = power(c, 1L << (m - i - 1));
            m = i;
            c = b * b % P;
            t = t * c % P;
            r = r * b % P;
        }
        return Math.min(r, P - r);
    }

    // Return the register, or an empty array if there is none.
    static int[] recoverShelf(int[] c) {
        int n = c.length, t = 0;
        int[] a = new int[n];
        while (t < n && c[t] == 0) {
            t++;  // viz: skip
        }
        if (t == n) return a;
        long first = t % 2 == 0 ? squareRoot(c[t]) : -1;
        if (first < 0) return new int[0];
        int[] b = Arrays.copyOfRange(c, t, n);
        int[] r = {(int) first};
        int len = b.length, m = 1;
        long half = (P + 1) / 2;
        while (m < len) {
            m = Math.min(2 * m, len);
            r = Arrays.copyOf(r, m);
            int[] q = multiply(Arrays.copyOf(b, m), seriesInverse(r, m));
            for (int i = 0; i < m; i++) r[i] = (int) ((r[i] + (long) q[i]) * half % P);  // viz: grow
        }
        System.arraycopy(r, 0, a, t / 2, len);
        return a;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        int[] a = recoverShelf(c);
        StringBuilder out = new StringBuilder();
        if (a.length == 0) out.append(-1);
        for (int i = 0; i < a.length; i++) out.append(i > 0 ? " " : "").append(a[i]);
        System.out.println(out);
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
