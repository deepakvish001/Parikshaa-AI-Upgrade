import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD) if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    // c with s[m] = sum of c[j] * s[m-1-j] for all m >= c.length
    static long[] shortestRule(long[] s) {
        long[] c = new long[0], old = new long[0];
        long oldGap = 1;
        int oldAt = -1;
        for (int m = 0; m < s.length; m++) {
            long guess = 0;
            for (int j = 0; j < c.length; j++) guess = (guess + c[j] * s[m - 1 - j]) % MOD;
            long gap = (s[m] - guess + MOD) % MOD;
            if (gap == 0) continue;
            if (oldAt < 0) {
                c = new long[m + 1];
                oldAt = m;
                oldGap = gap;
                continue;
            }
            long f = gap * power(oldGap, MOD - 2) % MOD;
            long[] before = c;
            int shift = m - oldAt - 1;
            c = Arrays.copyOf(c, Math.max(c.length, shift + 1 + old.length));
            c[shift] = (c[shift] + f) % MOD;
            for (int j = 0; j < old.length; j++) c[shift + 1 + j] = (c[shift + 1 + j] + (MOD - f) * old[j]) % MOD;
            if (m - before.length > oldAt - old.length) {
                old = before;
                oldAt = m;
                oldGap = gap;
            }
        }
        return c;
    }

    // all arrays have index 0 for the desk (with zeros) and 1..n for the stations
    static long expectedSeconds(int[] t, int[] a, int[] x, int[] b, int[] y) {
        int n = t.length - 1;
        long[] toA = new long[n + 1], toB = new long[n + 1];
        long[] now = new long[n + 1], later = new long[n + 1], s = new long[2 * n];
        for (int i = 1; i <= n; i++) {
            long inv = power(x[i] + y[i], MOD - 2);
            toA[i] = x[i] * inv % MOD;
            toB[i] = y[i] * inv % MOD;
            now[i] = t[i];
        }
        for (int m = 0; m < 2 * n; m++) {
            s[m] = now[1];
            for (int i = 1; i <= n; i++) later[i] = (toA[i] * now[a[i]] + toB[i] * now[b[i]]) % MOD;
            long[] swap = now;
            now = later;  // viz: move
            later = swap;
        }
        long[] c = shortestRule(s);
        // the sum of all s[m] is N(1) / Q(1) with Q = 1 - c[0] z - c[1] z^2 - ...
        long left = 1, top = 0;
        for (int j = 0; j < c.length; j++) {
            top = (top + left * s[c.length - 1 - j]) % MOD;
            left = (left - c[j] + MOD) % MOD;
        }
        return top * power(left, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] v = new int[5][n + 1];
        for (int i = 1; i <= n; i++) for (int k = 0; k < 5; k++) v[k][i] = in.nextInt();
        System.out.println(expectedSeconds(v[0], v[1], v[2], v[3], v[4]));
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
