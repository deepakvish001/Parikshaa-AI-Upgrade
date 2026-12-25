import java.io.*;
import java.util.*;

public class Main {
    static final long P = 1000000007L;

    static long[] inverse = new long[40];

    // The chosen factors end with `last`, taken `run` times, and have `ways` placements;
    // `left` slots are empty. Add the placements of all longer lists whose new factors
    // are at least `last` and have a product of at most `room`.
    static long extend(long room, long last, int run, long ways, long left) {
        if (ways == 0 || last > room) return 0;
        long fresh = ways * left % P, again = fresh * inverse[run + 1] % P;
        long total = again + fresh * (room - last) % P;
        if (last * last <= room) total += extend(room / last, last, run + 1, again, left - 1);
        return (total + larger(room, last, fresh, left - 1)) % P;
    }

    // The next factor c is larger than `last`, it has been placed already (`ways`),
    // and at least one more factor follows it.
    static long larger(long room, long last, long ways, long left) {
        if (ways == 0) return 0;
        long total = 0, c = last + 1, gap = 0, twins = 0;
        for (; c * c * c <= room; c++) total += extend(room / c, c, 1, ways, left);
        // exactly one more factor fits: c again, or anything from c + 1 to room / c
        for (; c * c <= room; c++) {
            gap += room / c - c;
            twins++;
        }
        return (total + ways * left % P * ((gap + twins * inverse[2]) % P)) % P;
    }

    // the number of rows of K strengths with product at most r
    static long rowsUpTo(long K, long r) {
        return (1 + K * (r - 1) + larger(r, 1, K, K - 1)) % P;
    }

    // the largest r with r^t <= n
    static long rootOf(long n, int t) {
        long low = 1, high = n;
        while (low < high) {
            long mid = (low + high + 1) / 2, value = 1;
            for (int i = 0; i < t && value <= n; i++) value *= mid;
            if (value <= n) low = mid;
            else high = mid - 1;
        }
        return low;
    }

    static int gcdOf(int a, int b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    // Return the number of different wheels, modulo P.
    static long countWheels(long k, long n) {
        inverse[1] = 1;
        for (int i = 2; i < 40; i++) inverse[i] = (P - P / i) * inverse[(int) (P % i)] % P;
        long total = 0, clear = k;  // clear: the turns that allow only clear glass
        for (int t = 1; (1L << t) <= n; t++) {
            long r = rootOf(n, t);  // viz: repeat
            if (k % t != 0) continue;
            int phi = 0;
            for (int i = 1; i <= t; i++) if (gcdOf(i, t) == 1) phi++;
            total = (total + phi * rowsUpTo(k / t, r)) % P;
            clear -= phi;
        }
        long inv = 1, b = k % P;
        for (long e = P - 2; e > 0; e >>= 1) {
            if ((e & 1) == 1) inv = inv * b % P;
            b = b * b % P;
        }
        return (total + clear) % P * inv % P;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long k = in.nextLong(), n = in.nextLong();
        System.out.println(countWheels(k, n));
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
