import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;

    static long power(long x, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, x = x * x % MOD)
            if ((e & 1) == 1) r = r * x % MOD;
        return r;
    }

    // Return the number of designs modulo 998244353.
    static long countBangles(int n, int m, int a, int b) {
        long[] fact = new long[n + 1];
        long[] inverse = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inverse[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
        long total = 0, width = b - a + 1;
        for (int d = 1; d <= m; d++) {
            if (m % d != 0 || n % d != 0) continue;
            int parts = m / d;
            long spare = n / d - parts - (long) parts * a;
            if (spare < 0) continue;
            int phi = d, rest = d;
            for (int p = 2; p * p <= rest; p++) {
                if (rest % p == 0) {
                    phi -= phi / p;
                    while (rest % p == 0) rest /= p;
                }
            }
            if (rest > 1) phi -= phi / rest;
            long ways = 0;
            for (int j = 0; j <= Math.min(parts, spare / width); j++) {
                int top = (int) (spare - j * width + parts - 1);
                long term = fact[parts] * inverse[j] % MOD * inverse[parts - j] % MOD * (fact[top] * inverse[parts - 1] % MOD * inverse[top - parts + 1] % MOD) % MOD;  // viz: term
                ways = (ways + ((j & 1) == 1 ? MOD - term : term)) % MOD;
            }
            total = (total + phi * ways) % MOD;
        }
        return total * power(m, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        System.out.println(countBangles(n, m, a, b));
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
