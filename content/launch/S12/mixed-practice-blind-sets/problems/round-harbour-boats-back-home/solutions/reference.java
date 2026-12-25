import java.io.*;
import java.util.*;

public class Main {
    static List<long[]> primesOf(long x) {
        List<long[]> found = new ArrayList<>();
        for (long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
            int k = 0;
            while (x % p == 0) {
                x /= p;
                k++;
            }
            if (k > 0) found.add(new long[] {p, k});
        }
        if (x > 1) found.add(new long[] {x, 1});
        return found;
    }

    static long times(long x, long y, long m) {
        return ((x * (y >> 20) % m << 20) + x * (y & 0xFFFFF)) % m;
    }

    static long power(long base, long e, long m) {
        long result = 1 % m;
        base %= m;
        for (; e > 0; e >>= 1) {
            if ((e & 1) == 1) result = times(result, base, m);
            base = times(base, base, m);
        }
        return result;
    }

    static long common(long x, long y) {
        return y == 0 ? x : common(y, x % y);
    }
    // Return the number of lamps over D evenings modulo 1000000007.
    static long luckyTotal(long n, long a, long D) {
        long mod = 1000000007;
        List<long[]> parts = new ArrayList<>();
        parts.add(new long[] {1, 1});
        for (long[] prime : primesOf(n)) {
            long p = prime[0], order = p - 1;
            for (long[] q : primesOf(p - 1))
                while (order % q[0] == 0 && power(a, order / q[0], p) == 1) order /= q[0];
            long block = 1;
            List<long[]> more = new ArrayList<>();
            for (int j = 0; j < prime[1]; j++) {
                block *= p;
                while (power(a, order, block) != 1 % block) order *= p;
                long phi = block - block / p;
                for (long[] part : parts) more.add(new long[] {part[0] / common(part[0], order) * order, part[1] * phi});
            }
            parts.addAll(more);
        }
        long total = 0;
        for (long[] part : parts) {
            total = (total + (part[1] % mod) * ((D / part[0]) % mod)) % mod;  // viz: divisor
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong(), a = in.nextLong(), D = in.nextLong();
        System.out.println(luckyTotal(n, a, D));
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
