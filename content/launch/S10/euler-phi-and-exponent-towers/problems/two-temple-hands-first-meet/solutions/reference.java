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

    static long firstMeet(long m, long a, long b) {
        long x = 1 % m, y = 1 % m;
        for (int t = 1; t <= 45; t++) {
            x = mulMod(x, a % m, m);
            y = mulMod(y, b % m, m);  // viz: tick
            if (x == y) return t;
        }
        long rest = 1, phi = 1;
        for (long[] pe : primePowers(m)) {
            long p = pe[0];
            boolean inA = a % p == 0, inB = b % p == 0;
            if (inA != inB) return -1;
            if (!inA) {
                long power = 1;
                for (int j = 0; j < pe[1]; j++) power *= p;
                rest *= power;
                phi *= power / p * (p - 1);
            }
        }
        long x0 = 1, x1 = 0, r0 = b % rest, r1 = rest;
        while (r1 != 0) {
            long t = r0 / r1;
            long r = r0 - t * r1;
            r0 = r1;
            r1 = r;
            long z = x0 - t * x1;
            x0 = x1;
            x1 = z;
        }
        long inverse = ((x0 % rest) + rest) % rest;
        long ratio = mulMod(a % rest, inverse, rest);
        long order = phi;
        for (long[] re : primePowers(phi))
            while (order % re[0] == 0 && powMod(ratio, order / re[0], rest) == 1 % rest) order /= re[0];
        return order * (45 / order + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            long m = in.nextLong();
            long a = in.nextLong();
            long b = in.nextLong();
            System.out.println(firstMeet(m, a, b));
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
