import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;
    static final int N = 200003;
    static long[] fact = new long[N];
    static long[] inv = new long[N];

    static long power(long b, long e) {
        long r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % M;
            b = b * b % M;
            e >>= 1;
        }
        return r;
    }

    static long choose(int a, int b) {
        if (b > a) return 0;
        return fact[a] * inv[b] % M * inv[a - b] % M;
    }

    static long upto(int n, long k) {
        return ((k + 1) * choose(n + 1, (int) k + 2) + k * choose(n + 1, (int) k + 1)) % M;
    }

    // queries[t] = {L, R, k}. Return the totals modulo 1000000007.
    static long[] teaBills(int[][] queries) {
        fact[0] = 1;
        for (int i = 1; i < N; i++) fact[i] = fact[i - 1] * i % M;
        inv[N - 1] = power(fact[N - 1], M - 2);
        for (int i = N - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long[] answers = new long[queries.length];
        for (int t = 0; t < queries.length; t++) {
            int low = queries[t][0], high = queries[t][1], k = queries[t][2];
            answers[t] = (upto(high, k) - upto(low - 1, k) + M) % M;  // viz: bill
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] a : queries) for (int j = 0; j < 3; j++) a[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long value : teaBills(queries)) out.append(value).append('\n');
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
