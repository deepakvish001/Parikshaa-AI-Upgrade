import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // a^e mod MOD by repeated squaring. a and the result stay below MOD, so each product is below 10^18 + small.
    static long powerMod(long a, long e) {
        long result = 1;
        a %= MOD;
        while (e > 0) {
            if ((e & 1) == 1) result = result * a % MOD;
            a = a * a % MOD;
            e >>= 1;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        // 6 * inv6 leaves 1 mod MOD. MOD is prime, so by Fermat inv6 = 6^(MOD - 2) mod MOD = 166666668.
        long inv6 = powerMod(6, MOD - 2);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long n = in.nextLong();
            // Reduce first: the 3 factors n, n + 1, 2n + 1 taken mod MOD, each below MOD.
            long a = n % MOD;
            long b = (a + 1) % MOD;
            long c = (2 * a + 1) % MOD;  // viz: reduce
            // Every product below is of 2 numbers below MOD, so it stays below about 10^18.
            long s = a * b % MOD * c % MOD * inv6 % MOD;  // viz: answer
            out.append(s).append('\n');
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
