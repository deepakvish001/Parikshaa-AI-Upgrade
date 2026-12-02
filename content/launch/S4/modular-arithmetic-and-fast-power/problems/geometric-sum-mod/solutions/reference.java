import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // base^e mod MOD. base and result stay below MOD < 2^30, so every product is below 2^60.
    static long powerMod(long base, long e) {
        long result = 1;
        base %= MOD;
        while (e > 0) {
            if (e % 2 == 1) result = result * base % MOD;
            base = base * base % MOD;
            e /= 2;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long r = in.nextLong(), n = in.nextLong();
            long rm = r % MOD;  // r can be 10^18: reduce it before anything else
            long ans;
            if (rm == 1) {
                ans = (n + 1) % MOD;  // viz: special
            } else {
                long pw = powerMod(rm, n + 1);  // viz: power
                long inv = powerMod(rm - 1 + MOD, MOD - 2);  // viz: inverse
                ans = (pw - 1 + MOD) % MOD * inv % MOD;  // viz: answer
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
