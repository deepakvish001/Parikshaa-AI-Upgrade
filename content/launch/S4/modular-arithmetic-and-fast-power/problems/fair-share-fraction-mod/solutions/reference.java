import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // base^exp mod MOD, iterative; base and result stay below MOD, so each product is below 2^60.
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
        long[] a = new long[n + 1];   // a[1..n]; a[0] is not a farmer
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // pre[i] = (a[1] + ... + a[i]) mod MOD
        long[] pre = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            pre[i] = (pre[i - 1] + a[i]) % MOD;   // viz: pre
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long length = r - l + 1;
            long diff = Math.floorMod(pre[r] - pre[l - 1], MOD);   // never negative
            // the inverse of length by Fermat: length^(MOD - 2)
            long ans = diff * powerMod(length, MOD - 2) % MOD;   // viz: query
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
