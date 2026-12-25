import java.io.*;
import java.util.*;

public class Main {
    static long best;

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

    static void walk(int i, long x, long period, long D, long[] m, long[] u, long[] v) {
        if (i == m.length) {
            long day = D + Math.floorMod(x - D, period);
            if (best < 0 || day < best) best = day;  // viz: better
            return;
        }
        long g = hcf(period, m[i]);
        long step = m[i] / g;
        long inv = inverse(period / g, step);
        for (int side = 0; side < 2; side++) {
            long want = side == 0 ? u[i] : v[i];
            if ((want - x) % g != 0) continue;
            long t = mulmod(Math.floorMod((want - x) / g, step), inv, step);
            walk(i + 1, x + period * t, period * step, D, m, u, v);  // viz: merge
        }
    }

    // bed i allows day d when d % m[i] is u[i] or v[i]. Return the first good day from D, or -1.
    static long sprayDay(long D, long[] m, long[] u, long[] v) {
        best = -1;
        walk(0, 0, 1, D, m, u, v);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int T = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (T-- > 0) {
            int k = in.nextInt();
            long D = in.nextLong();
            long[] m = new long[k], u = new long[k], v = new long[k];
            for (int i = 0; i < k; i++) {
                m[i] = in.nextLong();
                u[i] = in.nextLong();
                v[i] = in.nextLong();
            }
            out.append(sprayDay(D, m, u, v)).append('\n');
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
