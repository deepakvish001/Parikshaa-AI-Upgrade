import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        for (; e > 0; e >>= 1, b = b * b % M)
            if ((e & 1) == 1) r = r * b % M;
        return r;
    }

    static long[] countRings(int k, int[] queries) {
        int top = 0;
        for (int n : queries) top = Math.max(top, n);
        long[] fact = new long[top + 1];
        long[] inv = new long[top + 1];
        long[] ways = new long[top + 1];
        fact[0] = 1;
        for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % M;
        inv[top] = power(fact[top], M - 2);
        for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        ways[0] = 1;
        long running = 0;
        for (int n = 1; n <= top; n++) {
            if (n >= k) {
                running = (running + ways[n - k] * inv[n - k]) % M;  // viz: add
            }
            ways[n] = fact[n - 1] * running % M;  // viz: ring
        }
        long[] out = new long[queries.length];
        for (int i = 0; i < queries.length; i++) out[i] = ways[queries[i]];
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int k = in.nextInt();
        int[] queries = new int[q];
        for (int i = 0; i < q; i++) queries[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long v : countRings(k, queries)) sb.append(v).append('\n');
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
