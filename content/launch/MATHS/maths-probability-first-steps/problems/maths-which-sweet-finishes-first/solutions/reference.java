import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353;

    static long inverse(long b) {
        long r = 1, e = M - 2;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % M;
            b = b * b % M;
            e >>= 1;
        }
        return r;
    }

    // Return {kaju, barfi, peda}: the chance of finishing first, modulo M.
    static long[] firstToFinish(long a, long b, long c) {
        long s = inverse(a + b + c);
        long ab = inverse(a + b);
        long ac = inverse(a + c);
        long bc = inverse(b + c);
        long kaju = b * c % M * s % M * (ab + ac) % M;  // viz: kaju
        long barfi = a * c % M * s % M * (ab + bc) % M;  // viz: barfi
        long peda = a * b % M * s % M * (ac + bc) % M;
        return new long[] {kaju, barfi, peda};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            long[] r = firstToFinish(a, b, c);
            out.append(r[0]).append(' ').append(r[1]).append(' ').append(r[2]).append('\n');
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
