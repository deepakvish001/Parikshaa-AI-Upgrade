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

    // Return the values left in beds L .. L+m-2.
    static int[] leftOver(int[] f, int[] g, int L) {
        int n = f.length, m = g.length, rest = n - m + 1 - L;
        int[] front = Arrays.copyOf(multiply(Arrays.copyOf(f, L), seriesInverse(g, L)), L);
        int[] backF = new int[rest], backG = new int[m];
        for (int i = 0; i < rest; i++) backF[i] = f[n - 1 - i];
        for (int i = 0; i < m; i++) backG[i] = g[m - 1 - i];
        int[] quotient = multiply(backF, seriesInverse(backG, rest));
        int[] back = new int[rest];
        for (int i = 0; i < rest; i++) back[i] = quotient[rest - 1 - i];
        int[] water = f.clone(), one = multiply(front, g), two = multiply(back, g);
        for (int i = 0; i < one.length; i++) {
            water[i] = (water[i] - one[i] + P) % P;  // viz: front
        }
        for (int i = 0; i < two.length; i++) {
            water[L + i] = (water[L + i] - two[i] + P) % P;  // viz: back
        }
        return Arrays.copyOfRange(water, L, L + m - 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), L = in.nextInt();
        int[] f = new int[n], g = new int[m];
        for (int i = 0; i < n; i++) f[i] = in.nextInt();
        for (int i = 0; i < m; i++) g[i] = in.nextInt();
        int[] answer = leftOver(f, g, L);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < answer.length; i++) out.append(i > 0 ? " " : "").append(answer[i]);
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
