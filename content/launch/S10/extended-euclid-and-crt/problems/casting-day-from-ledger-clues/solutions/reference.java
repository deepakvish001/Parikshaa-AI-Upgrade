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

    // clue i: the day leaves remainder r[i] when divided by p[i]. Return {first, second}.
    static long[] castingDay(long N, long[] p, long[] r) {
        long rem = 0, mod = 1, day = 0, only = 0;
        for (int k = 1; k <= p.length; k++) {
            long q = p[k - 1], s = r[k - 1];
            if (only != 0) {
                if (day % q != s) return new long[] {-1, k};  // viz: check
                continue;
            }
            long g = hcf(mod, q);
            if ((s - rem) % g != 0) return new long[] {-1, k};
            long step = q / g;
            long d = (s - rem) / g % step;
            if (d < 0) d += step;
            long t = mulmod(d, inverse(mod / g, step), step);
            if (step > N / mod) {
                if (rem > N || t > (N - rem) / mod) return new long[] {-1, k};
                long x = rem + mod * t;
                if (x < 1) return new long[] {-1, k};
                day = x;
                only = k;
                continue;
            }
            rem += mod * t;  // viz: merge
            mod *= step;
            long left = rem != 0 ? (N - rem) / mod + 1 : N / mod;
            if (left == 1) {
                day = rem != 0 ? rem : mod;
                only = k;
            }
        }
        if (only != 0) return new long[] {only, day};
        return new long[] {0, rem != 0 ? (N - rem) / mod + 1 : N / mod};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long N = in.nextLong();
        int n = in.nextInt();
        long[] p = new long[n];
        long[] r = new long[n];
        for (int i = 0; i < n; i++) {
            p[i] = in.nextLong();
            r[i] = in.nextLong();
        }
        long[] answer = castingDay(N, p, r);
        System.out.println(answer[0] + " " + answer[1]);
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
