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

    static long[] fact, inv;

    static int[] productOf(int[] counts, int[] total, int lo, int hi) {
        if (hi - lo == 1) {
            int c = counts[lo];
            int[] poly = new int[c + 1];
            for (int b = 1; b <= c; b++) poly[b] = (int) (fact[c - 1] * inv[b - 1] % MOD * inv[c - b] % MOD * inv[b] % MOD);
            return poly;
        }
        int half = (total[lo] + total[hi]) / 2, mid = lo + 1;
        int high = hi - 1;
        while (mid < high) {
            int m = (mid + high) / 2;
            if (total[m] < half) mid = m + 1;
            else high = m;
        }
        int[] a = productOf(counts, total, lo, mid), b = productOf(counts, total, mid, hi);
        if ((long) a.length * b.length > 3000) return multiply(a, b);
        int[] out = new int[a.length + b.length - 1];
        for (int i = 0; i < a.length; i++)
            for (int j = 0; j < b.length; j++) out[i + j] = (int) ((out[i + j] + (long) a[i] * b[j]) % MOD);
        return out;
    }

    // Return the number of programmes with exactly K repeats, for K = 0..n-1.
    static int[] neighbourCounts(int[] counts) {
        int[] total = new int[counts.length + 1];
        for (int i = 0; i < counts.length; i++) total[i + 1] = total[i] + counts[i];
        int n = total[counts.length];
        fact = new long[n + 1];
        inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        int[] blocks = productOf(counts, total, 0, counts.length);
        int[] weighted = new int[n], signs = new int[n], out = new int[n];
        for (int j = 0; j < n; j++) {
            weighted[n - 1 - j] = (int) (blocks[n - j] * fact[n - j] % MOD * fact[j] % MOD);
            signs[j] = (int) (j % 2 == 0 ? inv[j] : MOD - inv[j]);
        }
        int[] joined = multiply(weighted, signs);
        for (int k = 0; k < n; k++) {
            out[k] = (int) (joined[n - 1 - k] * inv[k] % MOD);  // viz: invert
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int[] counts = new int[r];
        for (int i = 0; i < r; i++) counts[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int x : neighbourCounts(counts)) text.append(x).append(' ');
        System.out.println(text.toString().trim());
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
