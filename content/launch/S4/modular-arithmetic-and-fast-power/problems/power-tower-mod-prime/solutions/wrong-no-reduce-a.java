import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Mistake: never reduces base, so base * base overflows long when a is above about 3 * 10^9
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
            long a = in.nextLong(), b = in.nextLong(), c = in.nextLong();
            long ans;
            if (a % MOD == 0) {
                ans = (b == 0 && c > 0) ? 1 : 0;
            } else {
                long e = powerMod(b, c, MOD - 1);
                ans = powerMod(a, e, MOD);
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
