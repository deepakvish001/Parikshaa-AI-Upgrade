import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Bug: starts the power with x itself, not x % MOD. For x above about 3 * 10^9 the first
    // base * base passes 2^63 - 1 and wraps, so the side is wrong from the first round.
    static long powerMod(long base, long exp, long m) {
        long result = 1;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % m;
            base = base * base % m;
            exp >>= 1;
        }
        return result % m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long x = in.nextLong(), k = in.nextLong();
            long e = powerMod(2, k, MOD - 1);
            long ans = (x % MOD == 0) ? 0 : powerMod(x, e, MOD);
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
