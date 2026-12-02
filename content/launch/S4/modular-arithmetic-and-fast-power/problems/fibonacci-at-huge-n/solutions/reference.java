import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // x * y mod MOD for 2 x 2 matrices. Each entry is a sum of 2 products of numbers below MOD:
    // below 2 * MOD^2 < 2.1 * 10^18, inside long.
    static long[][] mul(long[][] x, long[][] y) {
        long[][] z = new long[2][2];
        for (int i = 0; i < 2; i++)
            for (int j = 0; j < 2; j++)
                z[i][j] = (x[i][0] * y[0][j] + x[i][1] * y[1][j]) % MOD;
        return z;
    }

    // F(n) mod MOD is the top-right entry of B^n, where B = [[1, 1], [1, 0]].
    static long fib(long n) {
        long[][] r = {{1, 0}, {0, 1}};   // R = the identity matrix
        long[][] b = {{1, 1}, {1, 0}};   // B = [[1, 1], [1, 0]]
        while (n > 0) {
            if ((n & 1) == 1) r = mul(r, b);   // this bit of n is 1: R = R * B
            b = mul(b, b);   // viz: square
            n >>= 1;
        }
        return r[0][1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong();
            long ans = fib(x);   // viz: ans
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
