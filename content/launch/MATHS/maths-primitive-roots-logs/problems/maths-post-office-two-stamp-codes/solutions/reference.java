import java.io.*;
import java.util.*;

public class Main {
    static long power(long x, long e, long p) {
        long r = 1 % p;
        for (x %= p; e > 0; e >>= 1) {
            if ((e & 1) != 0) r = r * x % p;
            x = x * x % p;
        }
        return r;
    }

    static long gcdOf(long x, long y) {
        return y == 0 ? x : gcdOf(y, x % y);
    }

    static long inverse(long x, long mod) {
        long r0 = mod, r1 = x % mod, t0 = 0, t1 = 1;
        while (r1 != 0) {
            long q = r0 / r1;
            long r2 = r0 - q * r1, t2 = t0 - q * t1;
            r0 = r1; r1 = r2;
            t0 = t1; t1 = t2;
        }
        return Math.floorMod(t0, mod);
    }

    static long[] secretCodes(long p, long k, long m, long a, long b) {
        if (a == 0 || b == 0) {
            return a == 0 && b == 0 ? new long[] {0} : new long[0];
        }
        long n = p - 1, rest = n;
        java.util.ArrayList<Long> primes = new java.util.ArrayList<>();
        for (long f = 2; f * f <= rest; f++) {
            if (rest % f != 0) continue;
            primes.add(f);
            while (rest % f == 0) rest /= f;
        }
        if (rest > 1) primes.add(rest);
        long g = 1;
        while (true) {
            boolean ok = true;
            for (long q : primes) ok = ok && power(g, n / q, p) != 1;
            if (ok) break;
            g++;
        }
        long s = 1;
        while (s * s <= n) s++;
        java.util.HashMap<Long, Long> table = new java.util.HashMap<>((int) s * 2);
        long value = 1 % p;
        for (long j = 0; j < s; j++) {
            table.putIfAbsent(value, j);  // viz: baby
            value = value * g % p;
        }
        long back = power(value, p - 2, p);
        long y = 0, mod = 1;
        long[] powers = {k, m}, stamps = {a, b};
        for (int side = 0; side < 2; side++) {
            long target = stamps[side], u = 0;
            for (long i = 0; i <= s; i++) {
                Long j = table.get(target);
                if (j != null) {
                    u = i * s + j;
                    break;
                }
                target = target * back % p;
            }
            long c = powers[side] % n, d = gcdOf(c, n);
            if (u % d != 0) return new long[0];
            long nn = n / d;
            long part = nn > 1 ? u / d * inverse(c / d, nn) % nn : 0;
            long common = gcdOf(mod, nn);
            if ((part - y) % common != 0) return new long[0];
            long step = nn / common;
            long diff = Math.floorMod((part - y) / common, step);
            long t = step > 1 ? diff * inverse(mod / common, step) % step : 0;
            y += mod * t;
            mod *= step;
        }
        long x = power(g, y, p), jump = power(g, mod, p);
        long[] codes = new long[(int) (n / mod)];
        for (int i = 0; i < codes.length; i++) {
            codes[i] = x;  // viz: code
            x = x * jump % p;
        }
        java.util.Arrays.sort(codes);
        return codes;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong(), k = in.nextLong(), m = in.nextLong(), a = in.nextLong(), b = in.nextLong();
        long[] codes = secretCodes(p, k, m, a, b);
        System.out.println(codes.length);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < codes.length; i++) out.append(i > 0 ? " " : "").append(codes[i]);
        if (codes.length > 0) System.out.println(out);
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
