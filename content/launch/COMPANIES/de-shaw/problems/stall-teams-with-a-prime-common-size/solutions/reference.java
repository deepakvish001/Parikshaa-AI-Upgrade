import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    static long primeTeams(int k, int[] a) {
        int n = a.length, top = 0;
        for (int x : a) top = Math.max(top, x);
        int[] seen = new int[top + 1];
        for (int x : a) seen[x]++;
        long[] fact = new long[n + 1], inv = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        boolean[] composite = new boolean[top + 1];
        for (int p = 2; p <= top; p++)
            if (!composite[p])
                for (int m = 2 * p; m <= top; m += p) composite[m] = true;
        long[] exact = new long[top + 1];
        long total = 0;
        for (int d = top; d > 1; d--) {
            int have = 0;
            long bigger = 0;
            for (int m = d; m <= top; m += d) {
                have += seen[m];
                bigger += exact[m];
            }
            if (have < k) continue;
            long ways = fact[have] * inv[k] % MOD * inv[have - k] % MOD;
            exact[d] = ((ways - bigger) % MOD + MOD) % MOD;  // viz: size
            if (!composite[d]) total = (total + exact[d]) % MOD;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(primeTeams(k, a));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
