import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long powMod(long base, long e) {
        long r = 1;
        base %= MOD;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        return r;
    }

    static int phi(int x) {
        int result = x;
        for (int p = 2; (long) p * p <= x; p++) {
            if (x % p == 0) {
                while (x % p == 0) x /= p;
                result -= result / p;
            }
        }
        if (x > 1) result -= result / x;
        return result;
    }

    // Return the number of different wheels modulo 1000000007.
    static long countWheels(int n, int k) {
        if (k > n) return 0;
        long[] choose = new long[k + 1], inv = new long[k + 1];
        inv[1] = 1;
        for (int i = 2; i <= k; i++) inv[i] = MOD - (MOD / i) * inv[(int) (MOD % i)] % MOD;
        choose[0] = 1;
        for (int i = 1; i <= k; i++) choose[i] = choose[i - 1] * (k - i + 1) % MOD * inv[i] % MOD;
        long total = 0;
        for (int d = 1; (long) d * d <= n; d++) {
            if (n % d != 0) continue;
            int[] pair = d == n / d ? new int[] {d} : new int[] {d, n / d};
            for (int length : pair) {
                long ring = 0;
                for (int j = 1; j <= k; j++) {
                    long here = (powMod(j - 1, length) + (length % 2 == 1 ? MOD + 1 - j : j - 1)) % MOD;
                    long term = choose[j] * here % MOD;
                    ring = (ring + ((k - j) % 2 == 1 ? MOD - term : term)) % MOD;
                }
                total = (total + phi(n / length) * ring) % MOD;  // viz: turn
            }
        }
        return total * powMod(n, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        System.out.println(countWheels(n, k));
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
