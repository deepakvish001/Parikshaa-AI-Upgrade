import java.io.*;
import java.util.*;

public class Main {
    // m is below 2^60, so the running remainder can take 4 more bits at a time
    static long mulmod(long a, long b, long m) {
        long hi = Math.multiplyHigh(a, b), lo = a * b;
        if (hi == 0 && lo >= 0) return lo % m;
        long r = hi % m;
        for (int s = 60; s >= 0; s -= 4) r = Long.remainderUnsigned((r << 4) | ((lo >>> s) & 15), m);
        return r;
    }

    static long powmod(long a, long e, long m) {
        long r = 1 % m;
        a %= m;
        while (e > 0) {
            if ((e & 1) == 1) r = mulmod(r, a, m);
            a = mulmod(a, a, m);
            e >>= 1;
        }
        return r;
    }

    static boolean isPrime(long n) {
        long[] bases = {2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37};
        if (n < 2) return false;
        for (long p : bases)
            if (n % p == 0) return n == p;
        long d = n - 1;
        int s = 0;
        while ((d & 1) == 0) {
            d >>= 1;
            s++;
        }
        for (long a : bases) {
            long x = powmod(a, d, n);
            if (x == 1 || x == n - 1) continue;
            boolean good = false;
            for (int j = 1; j < s && !good; j++) {
                x = mulmod(x, x, n);
                good = x == n - 1;
            }
            if (!good) return false;
        }
        return true;
    }

    static long common(long a, long b) {
        while (b != 0) {
            long t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    // one proper divisor of a composite n
    static long rho(long n) {
        if ((n & 1) == 0) return 2;
        for (long c = 1;; c++) {
            long x = 2, y = 2, ys = 2, q = 1, g = 1;
            for (long r = 1; g == 1; r <<= 1) {
                x = y;
                for (long i = 0; i < r; i++) y = (mulmod(y, y, n) + c) % n;
                for (long k = 0; k < r && g == 1; k += 128) {
                    ys = y;
                    for (long i = 0; i < 128 && i < r - k; i++) {
                        y = (mulmod(y, y, n) + c) % n;
                        q = mulmod(q, Math.abs(x - y), n);
                    }
                    g = common(q, n);
                }
            }
            if (g == n) {
                do {
                    ys = (mulmod(ys, ys, n) + c) % n;
                    g = common(Math.abs(x - ys), n);
                } while (g == 1);
            }
            if (g != n) return g;
        }
    }

    // adds the prime factors of n, with repeats, to out
    static void factorInto(long n, List<Long> out) {
        if (n == 1) return;
        if (isPrime(n)) {
            out.add(n);
            return;
        }
        long d = rho(n);
        factorInto(d, out);
        factorInto(n / d, out);
    }

    // Return {mu, lam} for the pots a^i mod n.
    static long[] colourLoop(long a, long n) {
        List<Long> found = new ArrayList<>();
        factorInto(n, found);
        Collections.sort(found);
        long rest = n, phi = 1, mu = 0;
        for (int i = 0; i < found.size();) {
            long p = found.get(i), power = 1;
            int e = 0;
            while (i < found.size() && found.get(i) == p) {
                i++;
                e++;
                power *= p;
            }
            if (a % p == 0) {
                long x = a;
                int v = 0;
                while (v < e && x % p == 0) {
                    v++;
                    x /= p;
                }
                mu = Math.max(mu, (e + v - 1) / v);
                rest /= power;
            } else {
                phi *= power / p * (p - 1);
            }
        }
        List<Long> primes = new ArrayList<>();
        factorInto(phi, primes);
        long lam = phi;
        for (long q : primes) {
            if (powmod(a, lam / q, rest) == 1 % rest) lam /= q;  // viz: shrink
        }
        return new long[] {mu, lam};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long a = in.nextLong(), n = in.nextLong();
            long[] r = colourLoop(a, n);
            System.out.println(r[0] + " " + r[1]);
        }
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
