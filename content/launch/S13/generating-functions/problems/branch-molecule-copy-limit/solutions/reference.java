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

    static int atoms;
    static long elements, copies;
    static long[] f, s, total, inv;

    // a[l..r) and zeros behind it, len numbers in all
    static long[] piece(long[] a, int l, int r, int len) {
        long[] out = new long[len];
        System.arraycopy(a, l, out, 0, r - l);
        return out;
    }

    // f[0..l) is known, and total[i] already holds its part of the sum for l <= i < r.
    static void grow(int l, int r) {
        if (l >= atoms) return;
        if (r - l <= 64) {
            for (int i = l; i < Math.min(r, atoms); i++) {
                long here = total[i];
                for (int a = l; a < i; a++) here = (here + f[a] * s[i - a]) % MOD;
                if (l > 0)
                    for (int b = l; b <= i; b++) here = (here + s[b] * f[i - b]) % MOD;
                f[i] = i == 0 ? 1 : here * inv[i] % MOD;  // viz: atom
                long d = i + 1, add = elements * f[i] % MOD * d % MOD, far = (copies + 1) * d;
                for (long j = d; j < atoms; j += d) s[(int) j] = (s[(int) j] + add) % MOD;
                for (long j = far; j < atoms; j += far) s[(int) j] = (s[(int) j] + (MOD - add) * (copies + 1)) % MOD;
            }
            return;
        }
        int mid = (l + r) / 2;
        grow(l, mid);
        if (mid >= atoms) return;
        int len = r - l;  // sums that pass len wrap around to places before mid, which are not read
        long[] a = piece(f, l, mid, len), b = piece(s, 0, l == 0 ? mid : len, len);
        ntt(a, false);
        ntt(b, false);
        for (int i = 0; i < len; i++) a[i] = a[i] * b[i] % MOD;
        if (l > 0) {
            long[] x = piece(s, l, mid, len), y = piece(f, 0, len, len);
            ntt(x, false);
            ntt(y, false);
            for (int i = 0; i < len; i++) a[i] = (a[i] + x[i] * y[i]) % MOD;
        }
        ntt(a, true);
        for (int i = mid; i < r; i++) total[i] = (total[i] + a[i - l]) % MOD;
        grow(mid, r);
    }

    static long countMolecules(int n, long c, long k) {
        int size = 1;
        while (size < n) size *= 2;
        atoms = n;
        elements = c % MOD;
        copies = Math.min(k, n);
        f = new long[size];  // f[i]: sets of branches with i atoms in total
        s = new long[size];
        total = new long[size];
        inv = new long[n + 2];
        inv[1] = 1;
        for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[(int) (MOD % i)] % MOD;
        grow(0, size);
        return elements * f[n - 1] % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong(), k = in.nextLong();
        System.out.println(countMolecules(n, c, k));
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
