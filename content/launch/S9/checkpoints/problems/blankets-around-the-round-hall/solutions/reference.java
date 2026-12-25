import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) == 1) r = r * b % MOD;
        return r;
    }

    static long choose(long[] fact, long[] inv, int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    // Question j has n[j] cots, m[j] colours and k[j] matching pairs. Return the list of answers.
    static long[] countColourings(int q, int[] n, int[] m, int[] k) {
        int top = 0;
        for (int x : n) top = Math.max(top, x);
        long[] fact = new long[top + 1], inv = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[top] = power(fact[top], MOD - 2);
        for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long[] out = new long[q];
        for (int j = 0; j < q; j++) {
            long answer = 0;
            if (2L * k[j] <= n[j]) {
                int left = n[j] - k[j];
                long places = (choose(fact, inv, left, k[j]) + choose(fact, inv, left - 1, k[j] - 1)) % MOD;
                long other = m[j] - 1;
                long paint = (power(other, left) + (left % 2 == 0 ? other : MOD - other)) % MOD;
                answer = places * paint % MOD;
            }
            out[j] = answer;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[] n = new int[q], m = new int[q], k = new int[q];
        for (int j = 0; j < q; j++) {
            n[j] = in.nextInt();
            m[j] = in.nextInt();
            k[j] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : countColourings(q, n, m, k)) text.append(x).append('\n');
        System.out.print(text);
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
