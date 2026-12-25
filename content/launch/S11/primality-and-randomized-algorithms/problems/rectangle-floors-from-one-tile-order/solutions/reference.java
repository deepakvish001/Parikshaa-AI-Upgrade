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

    static int[] primes;

    static void sieve() {
        boolean[] composite = new boolean[1000001];
        int[] found = new int[80000];
        int have = 0;
        for (int p = 2; p <= 1000000; p++) {
            if (composite[p]) continue;
            found[have++] = p;
            for (long m = (long) p * p; m <= 1000000; m += p) composite[(int) m] = true;
        }
        primes = Arrays.copyOf(found, have);
    }

    // Return {number of shapes, number of unbroken shapes}.
    static long[] floorShapes(long n) {
        if (primes == null) sieve();
        long divisors = 1;
        int kinds = 0;
        for (long p : primes) {
            if (p * p * p > n) break;
            if (n % p == 0) {
                int e = 0;
                while (n % p == 0) {
                    n /= p;
                    e++;
                }
                divisors *= e + 1;
                kinds++;
            }
        }
        if (n > 1) {
            long r = (long) Math.sqrt((double) n);
            while (r * r > n) r--;
            while ((r + 1) * (r + 1) <= n) r++;
            if (isPrime(n)) {
                divisors *= 2;
                kinds++;
            } else if (r * r == n) {
                divisors *= 3;
                kinds++;
            } else {
                divisors *= 4;
                kinds += 2;
            }
        }
        return new long[] {(divisors + 1) / 2, 1L << Math.max(kinds - 1, 0)};  // viz: order
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long[] a = floorShapes(in.nextLong());
            System.out.println(a[0] + " " + a[1]);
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
