import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[] fact;
    static long[] inv;

    static long choose(int a, int b) {
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    }

    // q[i] is {n, m, g}. Return one answer for each, modulo 1000000007.
    static long[] boardPatterns(int[][] q) {
        int top = 1;
        for (int[] a : q) top = Math.max(top, a[0] * a[0] + 1);
        fact = new long[top];
        inv = new long[top];
        fact[0] = 1;
        for (int i = 1; i < top; i++) fact[i] = fact[i - 1] * i % MOD;
        long base = fact[top - 1], e = MOD - 2, r = 1;
        while (e > 0) {
            if ((e & 1) == 1) r = r * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        inv[top - 1] = r;
        for (int i = top - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
        long[] answers = new long[q.length];
        for (int x = 0; x < q.length; x++) {
            int n = q[x][0], m = q[x][1], g = q[x][2];
            int cells = n * n, odd = n % 2;
            // fixed cells, cycle length, how many moves look like this
            int[][] moves = {{cells, 1, 1}, {odd, 2, 1}, {odd, 4, 2}, {n * odd, 2, 2}, {n, 2, 2}};
            int used = g == 1 ? 5 : 3;
            long total = 0;
            for (int i = 0; i < used; i++) {
                int f = moves[i][0], len = moves[i][1], times = moves[i][2];
                long fixed = 0;
                if (f == cells) {
                    fixed = choose(cells, m);
                } else {
                    int rest = (cells - f) / len;
                    for (int c = 0; c <= Math.min(f, m); c++)
                        if ((m - c) % len == 0 && (m - c) / len <= rest)
                            fixed = (fixed + choose(f, c) * choose(rest, (m - c) / len)) % MOD;
                }
                total = (total + times * fixed) % MOD;  // viz: move
            }
            long inverse = g == 1 ? 125000001L : 250000002L;  // 1/8 and 1/4
            answers[x] = total * inverse % MOD;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[][] q = new int[t][3];
        for (int[] a : q) for (int j = 0; j < 3; j++) a[j] = in.nextInt();
        for (long a : boardPatterns(q)) System.out.println(a);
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
