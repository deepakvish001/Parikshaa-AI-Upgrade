import java.io.*;
import java.util.*;

public class Main {
    static final int MOD = 1000000007;

    static int powerMod(int base, int exp) {
        int result = 1;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            exp >>= 1;
        }
        return result;
    }

    // Bug: keeps the codes, the prefix products and the fast power in int. pre[i - 1] * a[i] (and
    // base * base inside powerMod) is computed in int
    // and passes 2^31 - 1 as soon as both are above about 46341, so it wraps around.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n + 1], pre = new int[n + 1], ipre = new int[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextInt();
        pre[0] = 1;
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] * a[i] % MOD;
        ipre[n] = powerMod(pre[n], MOD - 2);
        for (int i = n; i >= 1; i--) ipre[i - 1] = ipre[i] * a[i] % MOD;
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            out.append(pre[r] * ipre[l - 1] % MOD).append('\n');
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
}
