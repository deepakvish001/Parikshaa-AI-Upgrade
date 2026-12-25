import java.io.*;
import java.util.*;

public class Main {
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

    // one y with y*y = d (mod p); d is a non-zero square and p is odd
    static long squareRoot(long d, long p) {
        long q = p - 1, s = 0;
        while (q % 2 == 0) {
            q /= 2;
            s++;
        }
        long z = 2;
        while (power(z, (p - 1) / 2, p) != p - 1) z++;
        long order = s, c = power(z, q, p), t = power(d, q, p), r = power(d, (q + 1) / 2, p);
        while (t != 1) {
            long i = 0, u = t;
            while (u != 1) {
                u = u * u % p;
                i++;
            }
            long g = power(c, 1L << (order - i - 1), p);
            order = i;
            c = g * g % p;
            t = t * c % p;
            r = r * g % p;
        }
        return r;
    }

    // Return {-1} if every token wins, else {count, tokens in increasing order}.
    static long[] freeTokens(long a, long b, long c, long p) {
        if (a == 0 && b == 0 && c == 0) return new long[] {-1};
        long[] roots = new long[3];
        int k = 0;
        if (p == 2) {
            for (long x = 0; x < 2; x++)
                if ((a * x + b * x + c) % 2 == 0) roots[++k] = x;
        } else if (a == 0) {
            if (b != 0) roots[++k] = (p - c) * power(b, p - 2, p) % p;
        } else {
            long d = (b * b % p - 4 * (a * c % p) % p + p) % p;
            long half = power(2 * a, p - 2, p);
            if (d == 0) {
                roots[++k] = (p - b) * half % p;
            } else if (power(d, (p - 1) / 2, p) == 1) {
                long r = squareRoot(d, p);
                long x = (r - b + p) % p * half % p;
                long y = (2 * p - r - b) % p * half % p;
                roots[++k] = Math.min(x, y);
                roots[++k] = Math.max(x, y);
            }
        }
        roots[0] = k;
        return Arrays.copyOf(roots, k + 1);  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong();
            long b = in.nextLong();
            long c = in.nextLong();
            long p = in.nextLong();
            long[] res = freeTokens(a, b, c, p);
            for (int i = 0; i < res.length; i++) out.append(i > 0 ? " " : "").append(res[i]);
            out.append('\n');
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
