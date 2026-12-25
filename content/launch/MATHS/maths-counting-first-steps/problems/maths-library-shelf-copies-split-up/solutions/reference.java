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

    // Return for each title the number of rows where its copies are not together.
    static long[] splitRows(int[] c) {
        int s = 0;
        for (int x : c) s += x;
        long[] fact = new long[s + 1];
        long[] inv = new long[s + 1];
        fact[0] = 1;
        for (int i = 1; i <= s; i++) fact[i] = fact[i - 1] * i % MOD;
        inv[s] = power(fact[s], MOD - 2);
        for (int i = s; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long base = 1;
        for (int x : c) base = base * inv[x] % MOD;
        long total = fact[s] * base % MOD;
        long[] answer = new long[c.length];
        for (int i = 0; i < c.length; i++) {
            long block = fact[s - c[i] + 1] * base % MOD * fact[c[i]] % MOD;  // viz: one
            answer[i] = (total - block + MOD) % MOD;  // viz: put
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int[] c = new int[k];
        for (int i = 0; i < k; i++) c[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : splitRows(c)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
