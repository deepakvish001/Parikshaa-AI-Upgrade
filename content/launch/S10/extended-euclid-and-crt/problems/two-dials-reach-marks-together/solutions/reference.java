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

    static long[] oneDial(long m, long a, long diff) {
        long g = gcdOf(a, m);
        if (diff % g != 0) return null;
        long period = m / g;
        return new long[] {diff / g % period * modinv(a / g, period) % period, period};
    }

    // Return the first tick k >= 0 with both hands on their marks, or -1.
    static long firstTick(long m, long a, long s, long u, long n, long b, long t, long v) {
        long[] left = oneDial(m, a, (u - s + m) % m);  // viz: left
        if (left == null) return -1;
        long[] right = oneDial(n, b, (v - t + n) % n);  // viz: right
        if (right == null) return -1;
        long r1 = left[0], m1 = left[1], r2 = right[0], m2 = right[1];
        long g = gcdOf(m1, m2);
        if ((r2 - r1) % g != 0) return -1;
        long step = m2 / g;
        long k = Math.floorMod((r2 - r1) / g, step) * modinv(m1 / g, step) % step;  // viz: join
        return r1 + m1 * k;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int cases = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (cases-- > 0) {
            long m = in.nextLong(), a = in.nextLong(), s = in.nextLong(), u = in.nextLong();
            long n = in.nextLong(), b = in.nextLong(), t = in.nextLong(), v = in.nextLong();
            out.append(firstTick(m, a, s, u, n, b, t, v)).append('\n');  // viz: done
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
