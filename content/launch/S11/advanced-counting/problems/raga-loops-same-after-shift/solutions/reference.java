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

    static long gcd(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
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

    static long countLoops(long n, long k) {
        List<Long> lengths = new ArrayList<>();
        for (long d = 1; d * d <= n; d++) {
            if (n % d == 0) {
                lengths.add(d);
                if (d * d != n) lengths.add(n / d);
            }
        }
        Collections.sort(lengths);
        long total = 0;
        for (long ring : lengths) {
            long shifts = gcd(ring, k);
            total = (total + phi(ring) * shifts % MOD * power(k % MOD, n / ring)) % MOD;  // viz: ring
        }
        return total * power(n % MOD * (k % MOD) % MOD, MOD - 2) % MOD;  // viz: avg
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long k = in.nextLong();
        System.out.println(countLoops(n, k));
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
