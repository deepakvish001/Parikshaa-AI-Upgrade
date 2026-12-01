import java.io.*;
import java.util.*;

// Mistake: (pw - 1) * inv % MOD without + MOD. When r is a multiple of M, pw = r^(n+1) mod M is 0,
// so pw - 1 = -1, and Java's % keeps the sign: a negative number is printed instead of 1.
public class Main {
    static final long MOD = 1000000007L;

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
            long rm = r % MOD;
            long ans;
            if (rm == 1) {
                ans = (n + 1) % MOD;
            } else {
                long pw = powerMod(rm, n + 1);
                long inv = powerMod(rm - 1 + MOD, MOD - 2);
                ans = (pw - 1) * inv % MOD;
            }
            out.append(ans).append('\n');
        }
        System.out.print(out);
    }
}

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
