import java.io.*;
import java.util.*;

public class Main {
    static final long P = 1000000007L;

    static long power(long b, long e, long mod) {
        long r = 1 % mod;
        b %= mod;
        for (; e > 0; e >>= 1) {
            if ((e & 1) == 1) r = r * b % mod;
            b = b * b % mod;
        }
        return r;
    }

    static long common(long a, long b) {
        while (b != 0) {
            long c = a % b;
            a = b;
            b = c;
        }
        return a;
    }

    // the prime powers of x as pairs {prime, exponent}
    static List<long[]> factorize(long x) {
        List<long[]> out = new ArrayList<>();
        for (long p = 2; p * p <= x; p++) {
            if (x % p != 0) continue;
            long e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            out.add(new long[] {p, e});
        }
        if (x > 1) out.add(new long[] {x, 1});
        return out;
    }

    // the smallest t >= 1 with g^t = 1 modulo q, a power of the prime p
    static long orderOf(long g, long p, long q) {
        long t = q / p * (p - 1);
        List<long[]> primes = factorize(p - 1);
        primes.add(new long[] {p, 1});
        for (long[] f : primes)
            while (t % f[0] == 0 && power(g, t / f[0], q) == 1) t /= f[0];
        return t;
    }

    // Return the largest number of patterns with no two alike, modulo P.
    static long countPatterns(long m, long g, long k) {
        List<long[]> groups = new ArrayList<>();  // {order of g modulo d, phi(d)}
        groups.add(new long[] {1, 1});
        for (long[] pe : factorize(m)) {
            List<long[]> old = new ArrayList<>(groups);
            long p = pe[0], q = 1;
            for (int i = 1; i <= pe[1]; i++) {
                q *= p;
                long t = orderOf(g, p, q), h = q / p * (p - 1);
                for (long[] a : old) groups.add(new long[] {a[0] / common(a[0], t) * t, a[1] * h});
            }
        }
        TreeMap<Long, Long> cycles = new TreeMap<>();  // length: number of cycles of that length
        for (long[] a : groups) cycles.merge(a[0], a[1] / a[0], Long::sum);
        long R = cycles.lastKey();
        List<long[]> turns = new ArrayList<>();  // {f, phi(f)} for the divisors f of R
        turns.add(new long[] {1, 1});
        for (long[] pe : factorize(R)) {
            List<long[]> old = new ArrayList<>(turns);
            long p = pe[0], q = 1;
            for (int i = 1; i <= pe[1]; i++) {
                q *= p;
                for (long[] a : old) turns.add(new long[] {a[0] * q, a[1] * (q / p * (p - 1))});
            }
        }
        turns.sort((a, b) -> Long.compare(a[0], b[0]));
        long total = 0;
        for (long[] turn : turns) {
            long e = R / turn[0], parts = 0;
            for (Map.Entry<Long, Long> c : cycles.entrySet()) parts += c.getValue() * common(c.getKey(), e);
            total = (total + turn[1] % P * power(k, parts, P)) % P;  // viz: presses
        }
        return total * power(R, P - 2, P) % P;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long m = in.nextLong(), g = in.nextLong(), k = in.nextLong();
        System.out.println(countPatterns(m, g, k));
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
