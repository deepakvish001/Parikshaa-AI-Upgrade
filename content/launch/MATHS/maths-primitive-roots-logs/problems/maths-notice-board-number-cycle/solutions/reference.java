import java.io.*;
import java.util.*;

public class Main {
    static List<long[]> factors(long n) {
        List<long[]> found = new ArrayList<>();
        for (long d = 2; d * d <= n; d += (d == 2 ? 1 : 2)) {
            if (n % d != 0) continue;
            int e = 0;
            while (n % d == 0) {
                n /= d;
                e++;
            }
            found.add(new long[] {d, e});
        }
        if (n > 1) found.add(new long[] {n, 1});
        return found;
    }

    static long power(long b, long e, long m) {
        long r = 1 % m;
        b %= m;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % m;
            b = b * b % m;
            e >>= 1;
        }
        return r;
    }

    // Return {s, p} for the board that starts at 1 % m and is multiplied by a.
    static long[] noticeCycle(long a, long m) {
        long s = 0, rest = 1, phi = 1;
        for (long[] f : factors(m)) {
            long q = f[0], e = f[1];
            if (a % q == 0) {
                long v = 0;
                for (long b = a; b % q == 0; b /= q) v++;
                s = Math.max(s, (e + v - 1) / v);
            } else {
                long part = 1;
                for (int i = 0; i < e; i++) part *= q;
                rest *= part;
                phi *= part / q * (q - 1);
            }
        }
        long order = phi;
        for (long[] f : factors(phi)) {
            long r = f[0];
            while (order % r == 0 && power(a, order / r, rest) == 1 % rest) order /= r;
        }
        return new long[] {s, order};  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long a = in.nextLong();
            long m = in.nextLong();
            long[] res = noticeCycle(a, m);
            System.out.println(res[0] + " " + res[1]);
        }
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
