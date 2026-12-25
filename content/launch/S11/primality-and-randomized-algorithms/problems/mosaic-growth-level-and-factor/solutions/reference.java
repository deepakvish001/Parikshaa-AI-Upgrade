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

    static boolean fits(long r, int k, long n) {
        long p = 1;
        for (int i = 0; i < k; i++) {
            if (r != 0 && p > n / r) return false;
            p *= r;
        }
        return true;
    }

    static long power(long r, int k) {
        long p = 1;
        for (int i = 0; i < k; i++) p *= r;
        return p;
    }

    // Return {p, k} with p prime, k >= 1 and p^k == n, or {-1, -1}.
    static long[] mosaicLevel(long n) {
        for (int k = 59; k >= 1; k--) {
            long r = n;
            if (k > 1) {
                r = Math.round(Math.pow((double) n, 1.0 / k));
                while (r > 0 && !fits(r, k, n)) r--;
                while (fits(r + 1, k, n)) r++;
            }
            if (power(r, k) == n) {
                if (isPrime(r)) return new long[] {r, k};  // viz: root
                return new long[] {-1, -1};
            }
        }
        return new long[] {-1, -1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long[] a = mosaicLevel(in.nextLong());
            out.append(a[0]).append(' ').append(a[1]).append('\n');
        }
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
