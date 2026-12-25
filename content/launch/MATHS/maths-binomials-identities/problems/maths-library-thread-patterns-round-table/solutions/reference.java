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

    static long choose(long[] fact, long[] inv, int a, int b) {
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    // queries holds values of n. Return one answer for each, modulo 1000000007.
    static long[] threadPatterns(int[] queries) {
        int top = 0;
        for (int n : queries) top = Math.max(top, 2 * n);
        long[] fact = new long[top + 1];
        long[] inv = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[top] = power(fact[top], MOD - 2);
        for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        int[] phi = new int[top + 1];
        for (int i = 0; i <= top; i++) phi[i] = i;
        for (int p = 2; p <= top; p++)
            if (phi[p] == p)
                for (int x = p; x <= top; x += p) phi[x] -= phi[x] / p;
        long[] answers = new long[queries.length];
        for (int q = 0; q < queries.length; q++) {
            int n = queries[q];
            long total = 0;
            for (int low = 1; low * low <= 2 * n; low++) {
                if (2 * n % low != 0) continue;
                int[] pair = low * low == 2 * n ? new int[] {low} : new int[] {low, 2 * n / low};
                for (int d : pair) {
                    long fixed = 0;
                    if (d == 1) fixed = choose(fact, inv, 2 * n, n) * power(n + 1, MOD - 2) % MOD;
                    else if (d == 2) fixed = choose(fact, inv, n, n / 2);
                    else if (n % d == 0) fixed = choose(fact, inv, 2 * n / d, n / d);
                    total = (total + phi[d] * fixed) % MOD;  // viz: order
                }
            }
            answers[q] = total * power(2 * n, MOD - 2) % MOD;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[] queries = new int[t];
        for (int i = 0; i < t; i++) queries[i] = in.nextInt();
        for (long a : threadPatterns(queries)) System.out.println(a);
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
