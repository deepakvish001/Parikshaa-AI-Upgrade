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

    // Return the least max(|x|, |y|) with a*x + b*y == d, or -1.
    static long leastMinutes(long a, long b, long d) {
        long g = gcdOf(a, b);
        if (d % g != 0) return -1;
        a /= g;
        b /= g;
        d /= g;
        long x0 = d % b * modinv(a, b) % b;  // viz: base
        long y0 = (d - a * x0) / b;
        long near = Math.floorDiv(y0 - x0, a + b);
        long best = -1;
        for (long k = near; k <= near + 1; k++) {
            long cost = Math.max(Math.abs(x0 + k * b), Math.abs(y0 - k * a));
            if (best < 0 || cost < best) best = cost;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), d = in.nextLong();
            out.append(leastMinutes(a, b, d)).append('\n');  // viz: done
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
