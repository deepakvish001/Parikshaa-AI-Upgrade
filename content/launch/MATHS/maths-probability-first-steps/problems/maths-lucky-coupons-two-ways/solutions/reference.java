import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353;
    static final int LIMIT = 200000;
    static long[] fact = new long[LIMIT + 1], inv = new long[LIMIT + 1];

    static long power(long b, long e) {
        long r = 1;
        b %= M;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % M;
            b = b * b % M;
            e >>= 1;
        }
        return r;
    }

    static long choose(int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % M * inv[a - b] % M;
    }

    static void build() {
        fact[0] = 1;
        for (int i = 1; i <= LIMIT; i++) fact[i] = fact[i - 1] * i % M;
        inv[LIMIT] = power(fact[LIMIT], M - 2);
        for (int i = LIMIT; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    }

    // Each query is {n, g, k, j}. Return {putBack, keep} modulo M for each.
    static long[][] couponChances(int[][] queries) {
        build();
        long[][] result = new long[queries.length][];
        for (int t = 0; t < queries.length; t++) {
            int n = queries[t][0], g = queries[t][1], k = queries[t][2], j = queries[t][3];
            long one = power(n, M - 2);
            long back = choose(k, j) * power(g * one % M, j) % M * power((n - g) * one % M, k - j) % M;  // viz: back
            long ways = choose(g, j) * choose(n - g, k - j) % M;
            long total = choose(n, k);
            long keep = ways * power(total, M - 2) % M;  // viz: keep
            result[t] = new long[] {back, keep};
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] queries = new int[q][4];
        for (int t = 0; t < q; t++)
            for (int i = 0; i < 4; i++) queries[t][i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] r : couponChances(queries)) out.append(r[0]).append(' ').append(r[1]).append('\n');
        System.out.print(out);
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
