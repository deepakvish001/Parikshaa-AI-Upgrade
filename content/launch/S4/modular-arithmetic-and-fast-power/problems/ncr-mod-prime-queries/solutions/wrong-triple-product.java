import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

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
        int q = in.nextInt();
        int[] qn = new int[q], qr = new int[q];
        int N = 0;
        for (int k = 0; k < q; k++) {
            qn[k] = in.nextInt();
            qr[k] = in.nextInt();
            N = Math.max(N, qn[k]);
        }
        long[] fact = new long[N + 1], invfact = new long[N + 1];
        fact[0] = 1;
        for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
        invfact[N] = powerMod(fact[N], MOD - 2);
        for (int i = N; i >= 1; i--) invfact[i - 1] = invfact[i] * i % MOD;
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int n = qn[k], r = qr[k];
            // Mistake: 3 numbers below MOD multiplied before 1 mod; the product reaches about 10^27 and wraps
            long ans = fact[n] * invfact[r] * invfact[n - r] % MOD;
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
