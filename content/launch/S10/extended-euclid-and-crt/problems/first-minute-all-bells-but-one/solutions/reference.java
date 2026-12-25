import java.io.*;
import java.util.*;

public class Main {
    static long hcf(long a, long b) {
        while (b != 0) {
            long x = a % b;
            a = b;
            b = x;
        }
        return a;
    }

    static long inverse(long a, long m) {
        long r0 = m, r1 = a % m, t0 = 0, t1 = 1;
        while (r1 != 0) {
            long q = r0 / r1, x = r0 - q * r1;
            r0 = r1;
            r1 = x;
            x = t0 - q * t1;
            t0 = t1;
            t1 = x;
        }
        return t0 < 0 ? t0 + m : t0;
    }

    static long mulmod(long a, long b, long m) {
        long low = a * b;
        if (Math.multiplyHigh(a, b) == 0 && low >= 0) return low % m;
        return java.math.BigInteger.valueOf(a).multiply(java.math.BigInteger.valueOf(b))
                .mod(java.math.BigInteger.valueOf(m)).longValue();
    }

    // a rule is {remainder, period}; null means impossible.
    static long[] join(long[] a, long[] b) {
        if (a == null || b == null) return null;
        long g = hcf(a[1], b[1]);
        if ((b[0] - a[0]) % g != 0) return null;
        long step = b[1] / g;
        long t = mulmod(Math.floorMod((b[0] - a[0]) / g, step), inverse(a[1] / g, step), step);
        return new long[] {a[0] + a[1] * t, a[1] * step};
    }

    // bell i rings at x when x % p[i] == r[i]. Return the first x with at least n - 1 ringing bells, or -1.
    static long firstMinute(long[] p, long[] r) {
        int n = p.length;
        long[][] after = new long[n + 1][];
        after[n] = new long[] {0, 1};
        for (int i = n - 1; i >= 0; i--) after[i] = join(after[i + 1], new long[] {r[i], p[i]});
        long[] before = {0, 1};
        long best = -1;
        for (int i = 0; i < n; i++) {
            long[] both = join(before, after[i + 1]);  // viz: drop
            if (both != null && (best < 0 || both[0] < best)) best = both[0];
            before = join(before, new long[] {r[i], p[i]});  // viz: grow
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] p = new long[n];
        long[] r = new long[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        System.out.println(firstMinute(p, r));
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
