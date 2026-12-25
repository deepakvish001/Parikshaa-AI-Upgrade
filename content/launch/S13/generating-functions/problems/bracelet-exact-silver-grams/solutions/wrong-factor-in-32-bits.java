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

    // The coefficients 0..top of (c_0 + c_1 y + ... + c_m y^m)^e.
    static long[] powerTerms(long[] kinds, long e, int top, long[] inv) {
        int m = kinds.length - 1;
        long under = power(kinds[0], MOD - 2);
        long[] f = new long[top + 1];
        f[0] = power(kinds[0], e);
        for (int g = 1; g <= top; g++) {
            long total = 0;
            for (int i = 1; i <= Math.min(g, m); i++) {
                long factor = (i * (int) (e + 1) - g) % MOD;
                total = (total + factor * kinds[i] % MOD * f[g - i]) % MOD;
            }
            f[g] = (total + MOD) % MOD * inv[g] % MOD * under % MOD;  // viz: term
        }
        return f;
    }

    static long phi(long d) {
        long out = d;
        for (long p = 2; p * p <= d; p++)
            if (d % p == 0) {
                out -= out / p;
                while (d % p == 0) d /= p;
            }
        return d > 1 ? out - out / d : out;
    }

    // phi(d) times the rows that a turn with groups of d equal beads keeps
    static long turn(long n, long d, int w, long[] kinds, long[] inv) {
        if (w % d != 0) return 0;
        int top = (int) (w / d);
        return phi(d) * powerTerms(kinds, n / d, top, inv)[top] % MOD;
    }

    // kinds[i] is the number of kinds of beads with i grams. Return the number of bracelets.
    static long countBracelets(long n, int w, long[] kinds) {
        long[] inv = new long[w + 2];
        inv[1] = 1;
        for (int i = 2; i <= w; i++) inv[i] = (MOD - MOD / i) * inv[(int) (MOD % i)] % MOD;
        long fixed = 0;
        for (long d = 1; d * d <= n; d++)
            if (n % d == 0) {
                fixed += turn(n, d, w, kinds, inv);
                if (d * d != n) fixed += turn(n, n / d, w, kinds, inv);
            }
        fixed %= MOD;
        int size = kinds.length;
        if (n % 2 == 1) {
            long[] pairs = powerTerms(kinds, n / 2, w / 2, inv);
            for (int i = 0; i < size; i++)
                if (i <= w && (w - i) % 2 == 0) fixed = (fixed + n * kinds[i] % MOD * pairs[(w - i) / 2]) % MOD;
        } else {
            if (w % 2 == 0) fixed = (fixed + n / 2 * powerTerms(kinds, n / 2, w / 2, inv)[w / 2]) % MOD;
            long[] pairs = powerTerms(kinds, n / 2 - 1, w / 2, inv);
            for (int i = 0; i < size; i++)
                for (int j = 0; j < size; j++)
                    if (i + j <= w && (w - i - j) % 2 == 0) {
                        long ends = kinds[i] * kinds[j] % MOD * (n / 2) % MOD;
                        fixed = (fixed + ends * pairs[(w - i - j) / 2]) % MOD;
                    }
        }
        return fixed * power(2 * n, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        int m = in.nextInt(), w = in.nextInt();
        long[] kinds = new long[m + 1];
        for (int i = 0; i <= m; i++) kinds[i] = in.nextLong();
        System.out.println(countBracelets(n, w, kinds));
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
