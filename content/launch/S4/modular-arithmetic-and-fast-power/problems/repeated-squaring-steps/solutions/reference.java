import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // base^exp mod m by binary exponentiation. base < m <= 1000000007, so every product is below
    // about 1.000000014 * 10^18, which fits in long (up to about 9.22 * 10^18).
    static long powerMod(long base, long exp, long m) {
        long result = 1 % m;
        base %= m;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % m;
            base = base * base % m;
            exp >>= 1;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong(), k = in.nextLong();
            long b = x % MOD;                          // the side, reduced: reduce x first
            long e = powerMod(2, k, MOD - 1);          // viz: reduce
            // k rounds give b^(2^k); for b != 0 the power 2^k shrinks mod M - 1 (Fermat)
            long ans = (b == 0) ? 0 : powerMod(b, e, MOD);
            out.append(ans).append('\n');              // viz: answer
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
