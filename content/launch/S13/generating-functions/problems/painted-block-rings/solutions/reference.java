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

    // 1 / a(x), the first n terms; the known part doubles each time.
    static long[] inverse(long[] a, int n) {
        long[] out = {power(a[0], MOD - 2)};
        while (out.length < n) {
            int have = out.length, keep = Math.min(2 * have, n);
            long[] fix = Arrays.copyOfRange(multiply(Arrays.copyOf(a, keep), out, keep), have, keep);
            for (int i = 0; i < fix.length; i++) fix[i] = (MOD - fix[i]) % MOD;
            long[] more = multiply(out, fix, keep - have);
            out = Arrays.copyOf(out, keep);
            System.arraycopy(more, 0, out, have, keep - have);
        }
        return out;
    }

    // chains[i] is the number of chains of length i, chains[0] = 1.
    // Return the numbers of painted rings of length 1..n (place i of the result, place 0 is not used).
    static long[] countRings(int n, long k, long[] chains) {
        long q = (k - 1) % MOD;
        long[] rest = inverse(chains, n + 1);
        long[] weight = new long[n + 1], a = new long[n + 1], b = new long[n + 1];
        a[0] = b[0] = 1;
        for (int i = 1; i <= n; i++) {
            long kinds = (MOD - rest[i]) % MOD;
            a[i] = (MOD - q * kinds % MOD) % MOD;
            b[i] = kinds;
            weight[i] = i * kinds % MOD;  // viz: kind
        }
        long[] first = inverse(a, n + 1), second = inverse(b, n + 1), tail = new long[n + 1];
        for (int i = 0; i <= n; i++) tail[i] = (first[i] - second[i] + MOD) * q % MOD;
        return multiply(weight, tail, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] chains = new long[n + 1];
        chains[0] = 1;
        for (int i = 1; i <= n; i++) chains[i] = in.nextLong();
        long[] rings = countRings(n, k, chains);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) out.append(rings[i]).append(i < n ? ' ' : '\n');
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
