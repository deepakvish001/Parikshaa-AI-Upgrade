import java.io.*;
import java.util.*;

public class Main {
    static long mulMod(long x, long y, long mod) {
        return ((x * (y >> 20)) % mod * (1L << 20) + x * (y & 1048575L)) % mod;
    }

    static long powMod(long b, long e, long mod) {
        long r = 1 % mod;
        b %= mod;
        while (e > 0) {
            if ((e & 1) == 1) r = mulMod(r, b, mod);
            b = mulMod(b, b, mod);
            e >>= 1;
        }
        return r;
    }

    static java.util.List<long[]> primePowers(long n) {
        java.util.List<long[]> found = new java.util.ArrayList<>();
        for (long p = 2; p * p <= n; p += (p == 2 ? 1 : 2)) {
            if (n % p != 0) continue;
            int e = 0;
            while (n % p == 0) {
                n /= p;
                e++;
            }
            found.add(new long[] {p, e});
        }
        if (n > 1) found.add(new long[] {n, 1});
        return found;
    }

    static long gcdOf(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    static long countRounds(long m, long a) {
        long rest = m;
        for (long g = gcdOf(rest, a); g > 1; g = gcdOf(rest, a)) rest /= g;
        java.util.List<long[]> pairs = new java.util.ArrayList<>();
        pairs.add(new long[] {1, 1});
        for (long[] pe : primePowers(rest)) {
            long p = pe[0];
            long order = p - 1;
            for (long[] re : primePowers(p - 1))
                while (order % re[0] == 0 && powMod(a, order / re[0], p) == 1) order /= re[0];
            java.util.List<long[]> more = new java.util.ArrayList<>();
            long power = p, phi = p - 1;
            for (int j = 0; j < pe[1]; j++) {
                if (powMod(a, order, power) != 1) order *= p;
                for (long[] x : pairs) more.add(new long[] {x[0] * phi, x[1] / gcdOf(x[1], order) * order});
                if (j + 1 < pe[1]) {
                    power *= p;
                    phi *= p;
                }
            }
            pairs.addAll(more);
        }
        long total = 0;
        for (long[] x : pairs) {
            total += x[0] / x[1];  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            long m = in.nextLong();
            long a = in.nextLong();
            System.out.println(countRounds(m, a));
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
