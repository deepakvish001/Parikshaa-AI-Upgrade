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

    static void solveDays(int low, int high, int f0, int[] g, int[] e, int[] f, int[] part) {
        if (high - low <= 48) {
            for (int i = low; i < high; i++) {
                if (i == 0) {
                    f[0] = f0;
                    continue;
                }
                long r = part[i];
                for (int j = low; j < i; j++) r = (r + (long) f[j] * g[i - j]) % P;
                f[i] = r % 2 == 0 ? (int) ((r + e[i]) % P) : (int) (r * e[i] % P);  // viz: day
            }
            return;
        }
        int mid = (low + high) / 2;
        solveDays(low, mid, f0, g, e, f, part);
        int[] share = multiply(Arrays.copyOfRange(f, low, mid), Arrays.copyOfRange(g, 1, high - low));
        for (int i = mid; i < high; i++) part[i] = (part[i] + share[i - low - 1]) % P;
        solveDays(mid, high, f0, g, e, f, part);
    }

    // g and e have n+1 places; place 0 is unused.
    static int[] wardCounts(int f0, int[] g, int[] e) {
        int size = g.length;
        int[] f = new int[size], part = new int[size];
        solveDays(0, size, f0, g, e, f, part);
        return f;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), f0 = in.nextInt();
        int[] g = new int[n + 1], e = new int[n + 1];
        for (int i = 1; i <= n; i++) g[i] = in.nextInt();
        for (int i = 1; i <= n; i++) e[i] = in.nextInt();
        int[] f = wardCounts(f0, g, e);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i <= n; i++) out.append(i > 0 ? " " : "").append(f[i]);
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
