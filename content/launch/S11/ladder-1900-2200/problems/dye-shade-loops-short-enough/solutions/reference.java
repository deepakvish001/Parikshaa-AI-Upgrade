import java.io.*;
import java.util.*;

public class Main {
    static long powmod(long base, long e, long mod) {
        return java.math.BigInteger.valueOf(base).modPow(java.math.BigInteger.valueOf(e), java.math.BigInteger.valueOf(mod)).longValue();
    }
    static ArrayList<long[]> primePowers(long v) {
        ArrayList<long[]> found = new ArrayList<>();
        for (long d = 2; d * d <= v; d++) {
            if (v % d != 0) continue;
            long e = 0;
            while (v % d == 0) {
                v /= d;
                e++;
            }
            found.add(new long[] {d, e});
        }
        if (v > 1) found.add(new long[] {v, 1});
        return found;
    }
    static long common(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    // Stirring turns x into a*x mod m, gcd(a, m) = 1. Return the number of loops of length at most t.
    static long shortLoops(long m, long a, long t) {
        ArrayList<long[]> groups = new ArrayList<>();
        groups.add(new long[] {1, 1, 1});
        for (long[] pe : primePowers(m)) {
            long p = pe[0], order = p - 1;
            for (long[] qe : primePowers(p - 1))
                while (order % qe[0] == 0 && powmod(a, order / qe[0], p) == 1) order /= qe[0];
            ArrayList<long[]> more = new ArrayList<>(groups);
            long power = 1;
            for (int j = 0; j < pe[1]; j++) {
                power *= p;
                while (powmod(a, order, power) != 1 % power) order *= p;
                long phi = power / p * (p - 1);
                for (long[] g : groups)
                    more.add(new long[] {g[0] * power, g[1] * phi, g[2] / common(g[2], order) * order});  // viz: group
            }
            groups = more;
        }
        long total = 0;
        for (long[] g : groups)
            if (g[2] <= t) total += g[1] / g[2];  // viz: add
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long m = in.nextLong(), a = in.nextLong(), t = in.nextLong();
        System.out.println(shortLoops(m, a, t));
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
