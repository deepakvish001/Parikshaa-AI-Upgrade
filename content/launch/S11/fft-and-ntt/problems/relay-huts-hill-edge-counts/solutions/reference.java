import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 998244353;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static void ntt(int[] a, boolean inverse) {
        int n = a.length;
        int[] w = new int[n];
        for (int h = 1; h < n; h *= 2) {
            long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
            if (inverse) step = power(step, MOD - 2);
            for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = (int) cur;
        }
        for (int k = 1; k < n; k *= 2) {
            int h = inverse ? k : n / (2 * k);
            for (int s = 0; s < n; s += 2 * h)
                for (int j = 0; j < h; j++) {
                    int u = a[s + j], v = a[s + j + h];
                    if (inverse) v = (int) ((long) v * w[h + j] % MOD);
                    int sum = u + v >= MOD ? u + v - MOD : u + v;
                    int dif = u - v < 0 ? u - v + MOD : u - v;
                    a[s + j] = sum;
                    a[s + j + h] = inverse ? dif : (int) ((long) dif * w[h + j] % MOD);
                }
        }
    }

    static int[] multiply(int[] a, int[] b) {
        int size = a.length + b.length - 1, n = 1;
        while (n < size) n *= 2;
        int[] x = Arrays.copyOf(a, n), y = Arrays.copyOf(b, n);
        ntt(x, false);
        ntt(y, false);
        long scale = power(n, MOD - 2);
        for (int i = 0; i < n; i++) x[i] = (int) ((long) x[i] * y[i] % MOD * scale % MOD);
        ntt(x, true);
        return Arrays.copyOf(x, size);
    }

    // The counts v(r, 1..C) of a grid with r rows, where C = top.length.
    static int[] farRow(int r, int p, int q, int[] top, int[] left) {
        int c = top.length, size = r + c;
        long[] fact = new long[size], inv = new long[size];
        fact[0] = 1;
        for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[size - 1] = power(fact[size - 1], MOD - 2);
        for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long down = power(q, r) * inv[r - 1] % MOD, step = 1;
        int[] share = new int[c], values = new int[r], facts = new int[size - 1];
        for (int i = 0; i < size - 1; i++) facts[i] = (int) fact[i];
        for (int d = 0; d < c; d++, step = step * p % MOD) share[d] = (int) (fact[r - 1 + d] * inv[d] % MOD * down % MOD * step % MOD);
        int[] fromTop = multiply(top, share);
        step = 1;
        for (int e = 0; e < r; e++, step = step * q % MOD) values[r - 1 - e] = (int) (left[r - 1 - e] * step % MOD * inv[e] % MOD);
        int[] joined = multiply(values, facts), row = new int[c];
        step = p;
        for (int j = 0; j < c; j++, step = step * p % MOD)
            row[j] = (int) ((fromTop[j] + joined[r - 1 + j] * inv[j] % MOD * step) % MOD);  // viz: cell
        return row;
    }

    // Return the last row and the last column.
    static int[][] relayEdges(int p, int q, int[] top, int[] left) {
        return new int[][] {farRow(left.length, p, q, top, left), farRow(top.length, q, p, left, top)};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), p = in.nextInt(), q = in.nextInt();
        int[] top = new int[c], left = new int[r];
        for (int i = 0; i < c; i++) top[i] = in.nextInt();
        for (int i = 0; i < r; i++) left[i] = in.nextInt();
        for (int[] edge : relayEdges(p, q, top, left)) {
            StringBuilder text = new StringBuilder();
            for (int x : edge) text.append(x).append(' ');
            System.out.println(text.toString().trim());
        }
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
