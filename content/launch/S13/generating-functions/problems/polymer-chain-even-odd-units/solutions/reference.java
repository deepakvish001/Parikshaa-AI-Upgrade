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

    // Return the number of valid chains of n units, modulo MOD.
    static long countChains(long n, int a, int b, int c) {
        int top = Math.max(a, b);
        long[] fact = new long[top + 1], back = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
        for (int i = 0; i <= top; i++) back[i] = power(fact[i], MOD - 2);
        long[] left = new long[a + 1], right = new long[b + 1];
        for (int i = 0; i <= a; i++) left[i] = fact[a] * back[i] % MOD * back[a - i] % MOD;
        for (int i = 0; i <= b; i++) {
            right[i] = fact[b] * back[i] % MOD * back[b - i] % MOD;
            if ((b - i) % 2 == 1) right[i] = MOD - right[i];
        }
        long[] coef = multiply(left, right, a + b + 1);
        long e = n % (MOD - 1), total = 0;
        for (int j = 0; j <= a + b; j++) {
            long base = 2 * j - a - b + c;
            long term = base == 0 ? 0 : power((base + MOD) % MOD, e);
            total = (total + coef[j] * term) % MOD;  // viz: term
        }
        return total * power(power(2, a + b), MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
        System.out.println(countChains(n, a, b, c));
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
