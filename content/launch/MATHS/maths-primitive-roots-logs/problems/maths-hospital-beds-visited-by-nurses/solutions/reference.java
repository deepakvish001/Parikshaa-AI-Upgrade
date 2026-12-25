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

    static long[] classD = new long[20], classR = new long[20];
    static long totalN;
    static int classes;

    static long unionSize(int first, long mod, long y, int sign) {
        long total = 0;
        for (int j = first; j < classes; j++) {
            long d = classD[j], r = classR[j], lcm = mod, z = y;
            if (mod % d == 0) {
                if (y % d != r) continue;
            } else {
                long common = gcdOf(mod, d);
                if ((r - y) % common != 0) continue;
                long part = d / common;
                long diff = Math.floorMod((r - y) / common, part);
                long t = diff * inverse(mod / common, part) % part;
                lcm = mod * part;
                z = y + mod * t;
            }
            total += sign * (totalN / lcm);  // viz: merge
            total += unionSize(j + 1, lcm, z, -sign);
        }
        return total;
    }

    static long bedsVisited(long p, long[] a, long[] b) {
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
        classes = 0;
        totalN = n;
        for (int i = 0; i < a.length; i++) {
            long order = n;
            for (long q : primes)
                while (order % q == 0 && power(a[i], order / q, p) == 1) order /= q;
            long d = n / order;  // viz: nurse
            long h = power(g, order, p), target = power(b[i], order, p);
            long s = 1;
            while (s * s <= d) s++;
            java.util.HashMap<Long, Long> table = new java.util.HashMap<>();
            long value = 1 % p;
            for (long j = 0; j < s; j++) {
                table.putIfAbsent(value, j);
                value = value * h % p;
            }
            long back = power(value, p - 2, p), r = 0;
            while (!table.containsKey(target)) {
                target = target * back % p;
                r += s;
            }
            classD[classes] = d;
            classR[classes] = (r + table.get(target)) % d;
            classes++;
        }
        return unionSize(0, 1, 0, 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long p = in.nextLong();
        int m = in.nextInt();
        long[] a = new long[m], b = new long[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextLong();
            b[i] = in.nextLong();
        }
        System.out.println(bedsVisited(p, a, b));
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
