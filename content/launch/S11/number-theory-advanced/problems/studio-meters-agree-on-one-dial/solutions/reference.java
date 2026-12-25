import java.io.*;
import java.util.*;

public class Main {
    static long powerMod(long b, long e, long p) {
        long r = 1 % p;
        for (b %= p; e > 0; e >>= 1, b = b * b % p)
            if ((e & 1) == 1) r = r * b % p;
        return r;
    }

    // meters[i] = {k, v}: x^k mod p must be v. Return the smallest x, or -1.
    static long smallestDial(long p, long[][] meters) {
        long g = p - 1, c = 1;
        for (long[] meter : meters) {
            long k = meter[0], v = meter[1];
            while (k > 0) {
                long left = c * powerMod(powerMod(v, g / k, p), p - 2, p) % p;
                long nk = g % k;
                g = k;
                c = v;
                k = nk;
                v = left;
            }
            if (v != 1) return -1;  // viz: merge
        }
        if (g * g >= p - 1) {
            for (long x = 1; x < p; x++)
                if (powerMod(x, g, p) == c) return x;  // viz: found
        }
        long[] primes = new long[40];
        int count = 0;
        long rest = p - 1;
        for (long d = 2; d * d <= rest; d++) {
            if (rest % d == 0) {
                primes[count++] = d;
                while (rest % d == 0) rest /= d;
            }
        }
        if (rest > 1) primes[count++] = rest;
        long root = 1;
        while (true) {
            boolean good = true;
            for (int f = 0; f < count; f++)
                if (powerMod(root, (p - 1) / primes[f], p) == 1) good = false;
            if (good) break;
            root++;
        }
        long order = (p - 1) / g, base = powerMod(root, g, p);
        long m = (long) Math.sqrt((double) order) + 1;
        java.util.HashMap<Long, Long> table = new java.util.HashMap<>();
        long value = 1;
        for (long j = 0; j < m; j++) {
            table.putIfAbsent(value, j);
            value = value * base % p;
        }
        long jump = powerMod(value, p - 2, p);
        value = c;
        long i = 0;
        while (i < m && !table.containsKey(value)) {
            value = value * jump % p;
            i++;
        }
        long x = powerMod(root, i * m + table.get(value), p);
        long turn = powerMod(root, order, p), best = x;
        for (long t = 0; t < g; t++) {
            if (x < best) best = x;
            x = x * turn % p;  // viz: walk
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong();
        int n = in.nextInt();
        long[][] meters = new long[n][2];
        for (int i = 0; i < n; i++) {
            meters[i][0] = in.nextLong();
            meters[i][1] = in.nextLong();
        }
        System.out.println(smallestDial(p, meters));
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
