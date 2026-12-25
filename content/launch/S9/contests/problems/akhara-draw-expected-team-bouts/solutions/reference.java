import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 998244353;
    static long[] fact, back;
    static long power(long b, long e) {
        long out = 1;
        for (; e > 0; e >>= 1, b = b * b % MOD)
            if ((e & 1) != 0) out = out * b % MOD;
        return out;
    }
    static long choose(int a, int b) {
        if (b < 0 || b > a) return 0;
        return fact[a] * back[b] % MOD * back[a - b] % MOD;
    }
    // q pairs of ranks l[i]..r[i] in a draw of 2^n wrestlers. Return the q answers modulo 998244353.
    static int[] expectedBouts(int n, int q, int[] l, int[] r) {
        int size = 1 << n;
        fact = new long[size + 1];
        back = new long[size + 1];
        fact[0] = 1;
        for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % MOD;
        back[size] = power(fact[size], MOD - 2);
        for (int i = size; i > 0; i--) back[i - 1] = back[i] * i % MOD;
        long[] over = new long[n];
        for (int k = 0; k < n; k++) over[k] = power(choose(size - 1, (1 << k) - 1), MOD - 2);
        int[] out = new int[q];
        for (int i = 0; i < q; i++) {
            long total = 0;
            for (int k = 0; k < n; k++) {
                int m = (1 << k) - 1;
                long ways = (choose(size - l[i] + 1, m + 1) - choose(size - r[i], m + 1) + MOD) % MOD;
                total = (total + ways * over[k]) % MOD;  // viz: round
            }
            out[i] = (int) total;
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] l = new int[q], r = new int[q];
        for (int i = 0; i < q; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int v : expectedBouts(n, q, l, r)) sb.append(v).append('\n');
        System.out.print(sb);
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
