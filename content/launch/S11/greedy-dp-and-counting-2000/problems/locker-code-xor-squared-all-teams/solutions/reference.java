import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] fact, inv, seen;
    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static long choose(int a, int b) {
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    static long signedSum(int m, int n, int k) {
        if (seen[m] < 0) {
            long total = 0;
            for (int j = Math.max(0, k - (n - m)); j <= Math.min(m, k); j++) {
                long ways = choose(m, j) * choose(n - m, k - j) % MOD;
                total = (total + ((j & 1) == 1 ? MOD - ways : ways)) % MOD;
            }
            seen[m] = total;
        }
        return seen[m];
    }

    // Return the sum of the squared master codes of all teams, modulo 1000000007.
    static long totalSquares(int k, int[] v) {
        int n = v.length;
        fact = new long[n + 1];
        inv = new long[n + 1];
        seen = new long[n + 1];
        Arrays.fill(seen, -1);
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        int[] has = new int[30];
        int[][] differ = new int[30][30];
        for (int x : v)
            for (int p = 0; p < 30; p++) {
                int bp = x >> p & 1;
                has[p] += bp;
                for (int q = 0; q < 30; q++) differ[p][q] += bp ^ (x >> q & 1);
            }
        long every = signedSum(0, n, k), answer = 0;
        int high = 0;
        for (int p = 0; p < 30; p++) {
            for (int q = 0; q < 30; q++) {
                long both = (every - signedSum(has[p], n, k) - signedSum(has[q], n, k) + signedSum(differ[p][q], n, k) + 2 * MOD) % MOD;
                answer = (answer + both * ((1L << (p + q)) % MOD)) % MOD;
            }
            high = p;  // viz: bit
        }
        return answer * power(4, MOD - 2) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = in.nextInt();
        System.out.println(totalSquares(k, v));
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
