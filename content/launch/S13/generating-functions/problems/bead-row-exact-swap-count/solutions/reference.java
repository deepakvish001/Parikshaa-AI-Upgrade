import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long power(long b, long e) {
        long r = 1;
        for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static void ntt(long[] a, boolean back) {
        int n = a.length;
        for (int i = 1, j = 0; i < n; i++) {
            int bit = n >> 1;
            for (; (j & bit) != 0; bit >>= 1) j ^= bit;
            j ^= bit;
            if (i < j) {
                long t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
        }
        long[] root = new long[Math.max(1, n / 2)];
        for (int len = 2; len <= n; len <<= 1) {
            int half = len / 2;
            long w = power(3, (MOD - 1) / len);
            if (back) w = power(w, MOD - 2);
            root[0] = 1;
            for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
            for (int s = 0; s < n; s += len)
                for (int i = 0; i < half; i++) {
                    long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                    a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                    a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
                }
        }
        if (back) {
            long f = power(n, MOD - 2);
            for (int i = 0; i < n; i++) a[i] = a[i] * f % MOD;
        }
    }

    static long[] multiply(long[] a, long[] b, int keep) {
        int n = 1, need = a.length + b.length - 1;
        while (n < need) n <<= 1;
        long[] x = Arrays.copyOf(a, n), y = Arrays.copyOf(b, n);
        ntt(x, false);
        ntt(y, false);
        for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % MOD;
        ntt(x, true);
        return Arrays.copyOf(x, keep);
    }

    static long[] s, f, total, inv;

    // f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r.
    static void solve(int l, int r) {
        if (r - l <= 64) {
            for (int i = Math.max(l, 1); i < r; i++) {
                long here = total[i];
                for (int j = l; j < i; j++) here = (here + f[j] * s[i - j]) % MOD;
                f[i] = here * inv[i] % MOD;  // viz: term
            }
            return;
        }
        int mid = (l + r) / 2;
        solve(l, mid);
        long[] part = multiply(Arrays.copyOfRange(f, l, mid), Arrays.copyOf(s, r - l), r - l);
        for (int i = mid; i < r; i++) total[i] = (total[i] + part[i - l]) % MOD;
        solve(mid, r);
    }

    // counts[i] is the number of beads of shade i + 1. Return the number of rows that need k swaps.
    static long countRows(int k, long[] counts) {
        long beads = 0;
        long[] big = new long[k + 2];
        for (long c : counts) {
            beads += c;
            big[(int) Math.min(c, k + 1)]++;
        }
        s = new long[k + 1];
        f = new long[k + 1];
        total = new long[k + 1];
        inv = new long[k + 2];
        long blocks = big[k + 1];  // shades with at least i beads
        for (int i = k; i > 0; i--) {
            blocks += big[i];
            long powerOfI = blocks - (i <= beads ? 1 : 0);
            for (int j = i; j <= k; j += i) s[j] += powerOfI * i;
        }
        for (int i = 0; i <= k; i++) s[i] = (s[i] % MOD + MOD) % MOD;
        inv[1] = 1;
        for (int i = 2; i <= k; i++) inv[i] = (MOD - MOD / i) * inv[(int) (MOD % i)] % MOD;
        f[0] = 1;
        solve(0, k + 1);
        return f[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), k = in.nextInt();
        long[] counts = new long[m];
        for (int i = 0; i < m; i++) counts[i] = in.nextLong();
        System.out.println(countRows(k, counts));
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
