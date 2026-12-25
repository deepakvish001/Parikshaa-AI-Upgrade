import java.io.*;
import java.util.*;

public class Main {
    static java.math.BigInteger big(long v) {
        return java.math.BigInteger.valueOf(v);
    }

    // over i = 0..n with v = (a*i+b)/c: sum of v, of i*v, of v*v
    static java.math.BigInteger[] sums(long a, long b, long c, long n) {
        if (a >= c || b >= c) {
            java.math.BigInteger u = big(a / c), w = big(b / c);
            java.math.BigInteger[] s = sums(a % c, b % c, c, n);  // viz: reduce
            java.math.BigInteger count = big(n + 1);
            java.math.BigInteger one = big(n).multiply(count).divide(big(2));
            java.math.BigInteger two = big(n).multiply(count).multiply(big(2 * n + 1)).divide(big(6));
            java.math.BigInteger f = s[0].add(u.multiply(one)).add(w.multiply(count));
            java.math.BigInteger g = s[1].add(u.multiply(two)).add(w.multiply(one));
            java.math.BigInteger h = s[2].add(u.multiply(u).multiply(two)).add(w.multiply(w).multiply(count))
                .add(u.multiply(w).multiply(one).shiftLeft(1)).add(u.multiply(s[1]).shiftLeft(1)).add(w.multiply(s[0]).shiftLeft(1));
            return new java.math.BigInteger[] {f, g, h};
        }
        long top = (a * n + b) / c;
        if (top == 0) return new java.math.BigInteger[] {big(0), big(0), big(0)};
        java.math.BigInteger[] s = sums(c, c - b - 1, a, top - 1);  // viz: swap
        java.math.BigInteger f = big(n).multiply(big(top)).subtract(s[0]);
        java.math.BigInteger g = big(top).multiply(big(n)).multiply(big(n + 1)).subtract(s[2]).subtract(s[0]).shiftRight(1);
        java.math.BigInteger h = big(n).multiply(big(top)).multiply(big(top + 1)).subtract(s[1].shiftLeft(1)).subtract(s[0].shiftLeft(1)).subtract(f);
        return new java.math.BigInteger[] {f, g, h};
    }

    // Return {p, q} of the variance in lowest terms.
    static java.math.BigInteger[] wearSpread(long n, long m, long a, long b) {
        a %= m;
        b %= m;
        java.math.BigInteger[] s = sums(a, b, m, n - 1);
        java.math.BigInteger one = big(n).multiply(big(n - 1)).divide(big(2));
        java.math.BigInteger two = big(n).multiply(big(n - 1)).multiply(big(2 * n - 1)).divide(big(6));
        java.math.BigInteger s1 = big(a).multiply(one).add(big(b).multiply(big(n))).subtract(big(m).multiply(s[0]));
        java.math.BigInteger s2 = big(a).multiply(big(a)).multiply(two)
            .add(big(a).multiply(big(b)).multiply(one).shiftLeft(1))
            .add(big(b).multiply(big(b)).multiply(big(n)))
            .subtract(big(m).multiply(big(a).multiply(s[1]).add(big(b).multiply(s[0]))).shiftLeft(1))
            .add(big(m).multiply(big(m)).multiply(s[2]));
        java.math.BigInteger num = big(n).multiply(s2).subtract(s1.multiply(s1));
        java.math.BigInteger den = big(n).multiply(big(n));
        java.math.BigInteger common = num.gcd(den);
        return new java.math.BigInteger[] {num.divide(common), den.divide(common)};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long n = in.nextLong(), m = in.nextLong(), a = in.nextLong(), b = in.nextLong();
            java.math.BigInteger[] r = wearSpread(n, m, a, b);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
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
