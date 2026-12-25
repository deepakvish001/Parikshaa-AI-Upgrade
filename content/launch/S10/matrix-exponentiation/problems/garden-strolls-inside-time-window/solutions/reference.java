import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] x, long[][] y) {
        int k = x.length;
        long[][] z = new long[k][k];
        for (int i = 0; i < k; i++)
            for (int j = 0; j < k; j++) {
                long v = 0;
                for (int m = 0; m < k; m++) v += x[i][m] * y[m][j];
                z[i][j] = v % MOD;
            }
        return z;
    }

    static long shorter(long[][][] jumps, long[][][] sums, int s, int t, long length) {
        int k = jumps[0].length;
        long[] row = new long[k];
        row[s] = 1;
        long found = 0;
        for (int j = 0; length > 0; j++, length >>= 1) {
            if ((length & 1) == 0) continue;
            long add = 0;
            for (int m = 0; m < k; m++) add += row[m] * sums[j][m][t];
            found = (found + add % MOD) % MOD;  // viz: bit
            long[] next = new long[k];
            for (int c = 0; c < k; c++) {
                long v = 0;
                for (int m = 0; m < k; m++) v += row[m] * jumps[j][m][c];
                next[c] = v % MOD;
            }
            row = next;
        }
        return found;
    }

    // queries[i] = {s, t, lo, hi} with gardens numbered from 1.
    static long[] windowWalks(long[][] ways, long[][] queries) {
        int k = ways.length;
        long[][] step = new long[k][k], total = new long[k][k];
        for (int i = 0; i < k; i++) {
            total[i][i] = 1;
            for (int j = 0; j < k; j++) step[i][j] = ways[i][j] % MOD;
        }
        long[][][] jumps = new long[60][][], sums = new long[60][][];
        for (int level = 0; level < 60; level++) {
            jumps[level] = step;
            sums[level] = total;
            long[][] next = times(total, step);
            for (int i = 0; i < k; i++)
                for (int j = 0; j < k; j++) next[i][j] = (next[i][j] + total[i][j]) % MOD;
            total = next;
            step = times(step, step);
        }
        long[] answers = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int s = (int) queries[i][0] - 1, t = (int) queries[i][1] - 1;
            long upper = shorter(jumps, sums, s, t, queries[i][3] + 1);
            long lower = shorter(jumps, sums, s, t, queries[i][2]);
            answers[i] = (upper - lower + MOD) % MOD;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), q = in.nextInt();
        long[][] ways = new long[k][k];
        for (int i = 0; i < k; i++)
            for (int j = 0; j < k; j++) ways[i][j] = in.nextLong();
        long[][] queries = new long[q][4];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 4; j++) queries[i][j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long a : windowWalks(ways, queries)) out.append(a).append('\n');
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
