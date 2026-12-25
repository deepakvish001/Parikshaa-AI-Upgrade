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

    static long times(long a, long b, long m) {
        long low = a * b;
        if (Math.multiplyHigh(a, b) == 0 && low >= 0) return low % m;
        return java.math.BigInteger.valueOf(a).multiply(java.math.BigInteger.valueOf(b))
                .mod(java.math.BigInteger.valueOf(m)).longValue();
    }

    // after k[i] ticks the hand is on v[i]. Return {number of pairs (s, a), smallest s} or {0, -1}.
    static long[] settings(long m, long[] k, long[] v) {
        long x = 0, L = 1;
        for (int i = 0; i < k.length; i++) {
            long d = (k[i] % m - k[0] % m + m) % m;
            long e = (v[i] - v[0] + m) % m;
            long g = hcf(d, m);
            if (e % g != 0) return new long[] {0, -1};
            long q = m / g;
            long want = times(e / g % q, inverse(d / g, q), q);
            long common = hcf(L, q);
            if ((want - x) % common != 0) return new long[] {0, -1};
            long step = q / common;
            long diff = Math.floorMod((want - x) / common, step);
            x += L * times(diff, inverse(L / common, step), step);
            L *= step;  // viz: join
        }
        long first = k[0] % m;
        long start = (v[0] - times(x, first, m) + m) % m;
        long spread = hcf(times(L, first, m), m);
        return new long[] {m / L, start % spread};  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long m = in.nextLong();
        int n = in.nextInt();
        long[] k = new long[n];
        long[] v = new long[n];
        for (int i = 0; i < n; i++) {
            k[i] = in.nextLong();
            v[i] = in.nextLong();
        }
        long[] answer = settings(m, k, v);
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
