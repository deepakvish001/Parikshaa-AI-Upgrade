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

    // Count x, y >= 0 with a*x + b*y == c and (x + y) % m == r.
    static long borderWays(long a, long b, long c, long m, long r) {
        long g = gcdOf(a, b);
        if (c % g != 0) return 0;
        a /= g;
        b /= g;
        c /= g;
        long x0 = c % b * modinv(a, b) % b;  // viz: base
        if (a * x0 > c) return 0;
        long y0 = (c - a * x0) / b;
        long last = y0 / a;  // viz: range
        long d = Math.floorMod(b - a, m);
        long need = Math.floorMod(r - (x0 + y0) % m, m);
        long h = gcdOf(d, m);
        if (need % h != 0) return 0;
        long period = m / h;
        long k0 = need / h * modinv(d / h, period) % period;  // viz: lamp
        if (k0 > last) return 0;
        return (last - k0) / period + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong(), m = in.nextLong(), r = in.nextLong();
            out.append(borderWays(a, b, c, m, r)).append('\n');  // viz: done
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
