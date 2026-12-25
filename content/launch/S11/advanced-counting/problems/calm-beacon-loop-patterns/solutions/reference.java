import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    static long phi(long x) {
        long result = x;
        for (long p = 2; p * p <= x; p++) {
            if (x % p == 0) {
                while (x % p == 0) x /= p;
                result -= result / p;
            }
        }
        if (x > 1) result -= result / x;
        return result;
    }

    static int countPatterns(int n, int h) {
        if (n % 2 != 0) return 0;
        long[] fact = new long[n + 1];
        long[] inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % MOD;
        long total = 0;
        for (int size = 2; size <= n; size += 2) {
            if (n % size != 0) continue;
            long inside = 0;
            for (int side = 0; side < 2; side++) {
                int period = h + 2 - side;
                long part = 0;
                for (int j = (size / 2) % period; j <= size; j += period) {
                    part = (part + inv[j] * inv[size - j]) % MOD;  // viz: pick
                }
                long weighted = part * period % MOD;
                inside = (inside + (side == 1 ? MOD - weighted : weighted)) % MOD;
            }
            total = (total + phi(n / size) * fact[size] % MOD * inside) % MOD;  // viz: size
        }
        return (int) (total * power(n, MOD - 2) % MOD);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int h = in.nextInt();
        System.out.println(countPatterns(n, h));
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
