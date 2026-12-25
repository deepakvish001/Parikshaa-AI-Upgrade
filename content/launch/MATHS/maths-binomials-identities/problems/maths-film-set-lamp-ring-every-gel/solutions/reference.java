import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long power(long b, long e) {
        long r = 1;
        b %= MOD;
        while (e > 0) {
            if ((e & 1) == 1) r = r * b % MOD;
            b = b * b % MOD;
            e >>= 1;
        }
        return r;
    }

    static long allUsed(long[] choose, int k, long c) {
        long s = 0;
        for (int j = 0; j <= k; j++) {
            long term = choose[j] * power(k - j, c) % MOD;
            s = (s + (j % 2 == 1 ? MOD - term : term)) % MOD;
        }
        return s;
    }

    // q[i] is {n, k}. Return one answer for each, modulo 1000000007.
    static long[] lampRings(int[][] q) {
        long[] answers = new long[q.length];
        for (int x = 0; x < q.length; x++) {
            long n = q[x][0];
            int k = q[x][1];
            long[] choose = new long[k + 1];
            choose[0] = 1;
            for (int row = 1; row <= k; row++)
                for (int j = row; j > 0; j--) choose[j] = (choose[j] + choose[j - 1]) % MOD;
            long total = 0;
            for (long d = 1; d * d <= n; d++) {
                if (n % d != 0) continue;
                long[] turns = d * d == n ? new long[] {d} : new long[] {d, n / d};
                for (long turn : turns) {
                    long phi = turn, rest = turn;
                    for (long p = 2; p * p <= rest; p++) {
                        if (rest % p != 0) continue;
                        phi -= phi / p;
                        while (rest % p == 0) rest /= p;
                    }
                    if (rest > 1) phi -= phi / rest;
                    total = (total + phi % MOD * allUsed(choose, k, n / turn)) % MOD;  // viz: turn
                }
            }
            if (n % 2 == 1) total = (total + n % MOD * allUsed(choose, k, (n + 1) / 2)) % MOD;  // viz: flip
            else total = (total + n / 2 % MOD * ((allUsed(choose, k, n / 2 + 1) + allUsed(choose, k, n / 2)) % MOD)) % MOD;  // viz: pair
            answers[x] = total * power(2 * n, MOD - 2) % MOD;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int[][] q = new int[t][2];
        for (int[] p : q) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        for (long a : lampRings(q)) System.out.println(a);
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
