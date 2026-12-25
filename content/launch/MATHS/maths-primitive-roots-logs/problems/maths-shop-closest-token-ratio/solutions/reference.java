import java.io.*;
import java.util.*;

public class Main {
    static long[] bestPair(long p, long q, long A, long B) {
        long a = 0, b = 1, c = 1, d = 0;
        long low = p, high = q;
        while (true) {
            long na = a + c, nb = b + d;  // viz: med
            if (na > A || nb > B) break;
            if (low == high) return new long[] {na, nb};
            if (low > high) {
                long k = Math.min((low - 1) / high, (A - a) / c);
                if (d != 0) k = Math.min(k, (B - b) / d);
                a += k * c; b += k * d; low -= k * high;  // viz: left
            } else {
                long k = Math.min((high - 1) / low, (B - d) / b);
                if (a != 0) k = Math.min(k, (A - c) / a);
                c += k * a; d += k * b; high -= k * low;  // viz: right
            }
        }
        if (a == 0) return new long[] {c, d};
        if (d == 0) return new long[] {a, b};
        java.math.BigInteger left = java.math.BigInteger.valueOf(low).multiply(java.math.BigInteger.valueOf(d));
        java.math.BigInteger right = java.math.BigInteger.valueOf(high).multiply(java.math.BigInteger.valueOf(b));
        if (left.compareTo(right) <= 0) return new long[] {a, b};
        return new long[] {c, d};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long p = in.nextLong(), q = in.nextLong(), A = in.nextLong(), B = in.nextLong();
            long[] r = bestPair(p, q, A, B);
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
