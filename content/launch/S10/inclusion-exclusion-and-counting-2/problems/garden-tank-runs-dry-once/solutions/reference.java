import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] fact, inverse;

    static void build(int limit) {
        fact = new long[limit + 1];
        inverse = new long[limit + 1];
        fact[0] = 1;
        for (int i = 1; i <= limit; i++) {
            fact[i] = fact[i - 1] * i % MOD;  // viz: fact
        }
        long result = 1, base = fact[limit];
        for (long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
            if ((e & 1) == 1) result = result * base % MOD;
        inverse[limit] = result;
        for (int i = limit; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    }

    static long choose(int n, int k) {
        if (k < 0) return 0;
        return fact[n] * inverse[k] % MOD * inverse[n - k] % MOD;
    }

    static long countOrders(int h, int p, int q) {
        if (q < h || h + p - q < 0) return 0;
        return (choose(p + q, q - h) - choose(p + q, q - h - 1) + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[][] days = new int[t][3];
        int limit = 0;
        for (int[] d : days) {
            for (int i = 0; i < 3; i++) d[i] = in.nextInt();
            limit = Math.max(limit, d[1] + d[2]);
        }
        build(limit);
        StringBuilder out = new StringBuilder();
        for (int[] d : days) {
            out.append(countOrders(d[0], d[1], d[2])).append('\n');  // viz: day
        }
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
