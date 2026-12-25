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

    // period == 0 stands for "larger than R": only the minute x is left.
    static void walk(int start, int size, long x, long period, long L, long R, long[] p, long[] r, long[] sums) {
        if (period == 0) {
            if (x >= L && x <= R) sums[size]++;
        } else {
            long upto = x <= R ? (R - x) / period + 1 : 0;
            long below = x < L ? (L - 1 - x) / period + 1 : 0;
            sums[size] += upto - below;  // viz: add
        }
        for (int i = start; i < p.length; i++) {
            if (period == 0) {
                if (x % p[i] == r[i]) walk(i + 1, size + 1, x, 0, L, R, p, r, sums);
                continue;
            }
            long g = hcf(period, p[i]);
            if ((r[i] - x) % g != 0) continue;
            long step = p[i] / g;
            long t = mulmod(Math.floorMod((r[i] - x) / g, step), inverse(period / g, step), step);
            if (x > R || t > (R - x) / period) continue;
            long next = step > R / period ? 0 : period * step;
            walk(i + 1, size + 1, x + period * t, next, L, R, p, r, sums);
        }
    }

    // bell i rings at x when x % p[i] == r[i]. Count the x in [L, R] with exactly t ringing bells.
    static long exactMinutes(int t, long L, long R, long[] p, long[] r) {
        int k = p.length;
        long[] sums = new long[k + 1];
        walk(0, 0, 0, 1, L, R, p, r, sums);
        long total = 0, ways = 1;
        for (int j = t; j <= k; j++) {
            total += ((j - t) % 2 != 0 ? -ways : ways) * sums[j];  // viz: fix
            ways = ways * (j + 1) / (j + 1 - t);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int T = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (T-- > 0) {
            int k = in.nextInt();
            int t = in.nextInt();
            long L = in.nextLong();
            long R = in.nextLong();
            long[] p = new long[k], r = new long[k];
            for (int i = 0; i < k; i++) {
                p[i] = in.nextLong();
                r[i] = in.nextLong();
            }
            out.append(exactMinutes(t, L, R, p, r)).append('\n');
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
