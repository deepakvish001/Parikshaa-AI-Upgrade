import java.io.*;
import java.util.*;

public class Main {
    static long power(long b, long e, long p) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % p;
            b = b * b % p;
            e >>= 1;
        }
        return r;
    }

    // Return the smallest total price of gears that reach every target from 1, or -1.
    static long cheapestGears(int p, int[] gears, int[] price, int[] targets) {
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

        long need = 1;
        for (int t : targets) {
            if (power(t, need, p) == 1) continue;
            long order = p - 1;
            for (int i = 0; i < count; i++)
                while (order % primes[i] == 0 && power(t, order / primes[i], p) == 1) order /= primes[i];
            long a = need, b = order;
            while (b != 0) {
                long c = a % b;
                a = b;
                b = c;
            }
            need = need / a * order;
        }

        long[] checks = new long[40];
        int bits = 0;
        for (int i = 0; i < count; i++) {
            long q = primes[i];
            if (need % q != 0) continue;
            long full = 1, step = q;
            while (need % (full * q) == 0) full *= q;
            while ((p - 1) % (step * q) == 0) step *= q;
            checks[bits++] = (p - 1) / (step / full * q);
        }

        final long INF = 1000000000000000000L;
        int size = 1 << bits;
        long[] cheapest = new long[size];
        long[] best = new long[size];
        java.util.Arrays.fill(cheapest, INF);
        java.util.Arrays.fill(best, INF);
        for (int i = 0; i < gears.length; i++) {
            int mask = 0;
            for (int bit = 0; bit < bits; bit++)
                if (power(gears[i], checks[bit], p) != 1) mask |= 1 << bit;
            cheapest[mask] = Math.min(cheapest[mask], price[i]);  // viz: gear
        }

        best[0] = 0;
        for (int mask = 1; mask < size; mask++) {
            if (cheapest[mask] == INF) continue;
            for (int have = 0; have < size; have++)
                best[have | mask] = Math.min(best[have | mask], best[have] + cheapest[mask]);
        }
        return best[size - 1] < INF ? best[size - 1] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int p = in.nextInt(), n = in.nextInt(), m = in.nextInt();
        int[] gears = new int[n];
        int[] price = new int[n];
        int[] targets = new int[m];
        for (int i = 0; i < n; i++) gears[i] = in.nextInt();
        for (int i = 0; i < n; i++) price[i] = in.nextInt();
        for (int i = 0; i < m; i++) targets[i] = in.nextInt();
        System.out.println(cheapestGears(p, gears, price, targets));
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
