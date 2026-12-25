import java.io.*;
import java.util.*;

public class Main {
    static long gcdOf(long a, long b) {
        return b == 0 ? a : gcdOf(b, a % b);
    }

    static long modinv(long a, long m) {
        long r0 = a % m, r1 = m, s0 = 1, s1 = 0;
        while (r1 != 0) {
            long q = r0 / r1, t = r0 - q * r1;
            r0 = r1;
            r1 = t;
            t = s0 - q * s1;
            s0 = s1;
            s1 = t;
        }
        return (s0 % m + m) % m;
    }

    // Count t in [lo, hi] with t % p == a that has a small strike within w minutes.
    static long heardTogether(long p, long a, long q, long b, long w, long lo, long hi) {
        if (2 * w + 1 >= q) {
            return Math.floorDiv(hi - a, p) - Math.floorDiv(lo - 1 - a, p);  // viz: all
        }
        long g = gcdOf(p, q);
        long step = q / g;
        long every = p * step;
        long inv = modinv(p / g, step);
        long total = 0;
        for (long e = -w; e <= w; e++) {
            long diff = b + e - a;  // viz: gap
            if (diff % g == 0) {
                long first = a + p * (Math.floorMod(diff / g, step) * inv % step);
                total += Math.floorDiv(hi - first, every) - Math.floorDiv(lo - 1 - first, every);  // viz: add
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long p = in.nextLong(), a = in.nextLong(), q = in.nextLong(), b = in.nextLong();
            long w = in.nextLong(), lo = in.nextLong(), hi = in.nextLong();
            System.out.println(heardTogether(p, a, q, b, w, lo, hi));  // viz: done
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
