import java.io.*;
import java.util.*;

public class Main {
    static final long P = 998244353L;

    static long power(long x, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, x = x * x % P)
            if ((e & 1) == 1) r = r * x % P;
        return r;
    }

    static void transform(int[] a, int[] roots) {
        int size = a.length;
        for (int i = 1, j = 0; i < size; i++) {
            int bit = size >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j |= bit;
            if (i < j) {
                int s = a[i];
                a[i] = a[j];
                a[j] = s;
            }
        }
        for (int half = 1; half < size; half *= 2)
            for (int i = 0; i < size; i += 2 * half)
                for (int k = 0; k < half; k++) {
                    int u = a[i + k], v = (int) ((long) a[i + half + k] * roots[half + k] % P);
                    int s = u + v - (int) P, d = u - v;
                    a[i + k] = s + ((s >> 31) & (int) P);
                    a[i + half + k] = d + ((d >> 31) & (int) P);
                }
    }

    static int[] product(int[] x, int[] y, int[] roots) {
        int size = x.length;
        int[] r = new int[size];
        for (int i = 0; i < size; i++) r[i] = (int) ((long) x[i] * y[i] % P);
        transform(r, roots);
        for (int i = 1, j = size - 1; i < j; i++, j--) {
            int s = r[i];
            r[i] = r[j];
            r[j] = s;
        }
        long inv = power(size, P - 2);
        for (int i = 0; i < size; i++) r[i] = (int) (r[i] * inv % P);
        return r;
    }

    // Return the positions (from 1, increasing) where the die fits on the bar.
    static int[] fitPositions(int[] bar, int[] die) {
        int n = bar.length, m = die.length, size = 1;
        while (size < n + m) size *= 2;
        int[] roots = new int[size];
        for (int half = 1; half < size; half *= 2) {
            long step = power(3, (P - 1) / (2 * half)), w = 1;
            for (int k = 0; k < half; k++, w = w * step % P) roots[half + k] = (int) w;
        }
        int[][] t = new int[3][size], p = new int[3][size];
        for (int i = 0; i < n; i++)
            if (bar[i] > 0) {
                t[0][i] = 1;
                t[1][i] = bar[i];
                t[2][i] = bar[i] * bar[i];
            }
        for (int i = 0; i < m; i++) {
            int v = die[m - 1 - i];
            if (v > 0) {
                p[0][i] = 1;
                p[1][i] = v;
                p[2][i] = v * v;
            }
        }
        for (int e = 0; e < 3; e++) {
            transform(t[e], roots);
            transform(p[e], roots);
        }
        int[] count = product(t[0], p[0], roots);
        int[] a = product(t[1], p[0], roots), b = product(t[0], p[1], roots);
        int[] c = product(t[2], p[0], roots), d = product(t[1], p[1], roots), e = product(t[0], p[2], roots);
        int[] found = new int[n - m + 1];
        int used = 0;
        for (int i = 0; i + m <= n; i++) {
            int at = i + m - 1;
            long k = count[at], total = (long) a[at] - b[at];
            long squares = (long) c[at] - 2L * d[at] + e[at];
            if (k * squares == total * total) found[used++] = i + 1;  // viz: take
        }
        return java.util.Arrays.copyOf(found, used);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] bar = new int[n], die = new int[m];
        for (int i = 0; i < n; i++) bar[i] = in.nextInt();
        for (int i = 0; i < m; i++) die[i] = in.nextInt();
        int[] found = fitPositions(bar, die);
        StringBuilder out = new StringBuilder().append(found.length).append('\n');
        for (int i = 0; i < found.length; i++) out.append(found[i]).append(i + 1 < found.length ? " " : "\n");
        System.out.print(out);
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
