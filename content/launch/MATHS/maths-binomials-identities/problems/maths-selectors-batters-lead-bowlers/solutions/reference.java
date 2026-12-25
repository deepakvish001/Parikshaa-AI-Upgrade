import java.io.*;
import java.util.*;

public class Main {
    static final long M = 1000000007L;
    static final int N = 400001;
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

    static long choose(int n, int r) {
        if (r < 0 || r > n) return 0;
        return fact[n] * inv[r] % M * inv[n - r] % M;
    }

    // queries[t] = {a, b, d}. Return {squads, caps} for each.
    static long[][] squadCounts(int[][] queries) {
        fact[0] = 1;
        for (int i = 1; i < N; i++) fact[i] = fact[i - 1] * i % M;
        inv[N - 1] = power(fact[N - 1], M - 2);
        for (int i = N - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
        long[][] answers = new long[queries.length][];
        for (int t = 0; t < queries.length; t++) {
            int a = queries[t][0], b = queries[t][1], d = queries[t][2];
            long squads = choose(a + b, b + d);
            long caps = a * choose(a + b - 1, b + d - 1) % M;
            answers[t] = new long[] {squads, caps};  // viz: merge
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] t : queries) for (int j = 0; j < 3; j++) t[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long[] p : squadCounts(queries)) out.append(p[0]).append(' ').append(p[1]).append('\n');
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
