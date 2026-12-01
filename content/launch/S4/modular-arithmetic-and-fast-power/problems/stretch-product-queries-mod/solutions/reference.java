import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // base^exp mod MOD by binary exponentiation; base < MOD, so every product is below about
    // 1.000000014 * 10^18, which fits in long (up to about 9.22 * 10^18).
    static long powerMod(long base, long exp) {
        long result = 1;
        base %= MOD;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            exp >>= 1;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n + 1];   // a[1..n]; every code is from 1 to MOD - 1
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // pre[i] = a[1] * ... * a[i] mod MOD, with pre[0] = 1
        long[] pre = new long[n + 1], ipre = new long[n + 1];
        pre[0] = 1;
        for (int i = 1; i <= n; i++) {
            pre[i] = pre[i - 1] * a[i] % MOD;          // viz: prefix
        }
        // ipre[i] = the inverse of pre[i]: 1 Fermat inverse for pre[n], then walk back
        ipre[n] = powerMod(pre[n], MOD - 2);
        for (int i = n; i >= 1; i--) {
            ipre[i - 1] = ipre[i] * a[i] % MOD;        // viz: inv
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long ans = pre[r] * ipre[l - 1] % MOD;
            out.append(ans).append('\n');              // viz: query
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
