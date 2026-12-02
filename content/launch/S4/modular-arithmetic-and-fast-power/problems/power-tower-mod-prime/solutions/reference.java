import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // base^exp mod m, iterative. base and result stay below m <= MOD, so each product is below 2^60.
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
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            long base = a % MOD;   // reduce a first: a can be up to 10^18
            long ans;
            if (base == 0) {
                // 0 to the power b^c: 1 when b^c = 0 (b = 0 and c >= 1), else 0
                ans = (b == 0 && c > 0) ? 1 : 0;   // viz: zero
            } else {
                // Fermat: base^(MOD - 1) = 1, so only b^c mod (MOD - 1) matters
                long e = powerMod(b, c, MOD - 1);   // viz: exp
                ans = powerMod(base, e, MOD);   // viz: ans
            }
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
