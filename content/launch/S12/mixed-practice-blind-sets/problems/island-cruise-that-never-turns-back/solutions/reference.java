import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] x, long[][] y) {
        int rows = x.length, mid = y.length, cols = y[0].length;
        long[][] z = new long[rows][cols];
        for (int i = 0; i < rows; i++)
            for (int k = 0; k < mid; k++) {
                if (x[i][k] == 0) continue;
                for (int j = 0; j < cols; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
            }
        return z;
    }

    // lanes[i] = {a, b}, islands are 1..n. Return the count modulo 10^9 + 7.
    static long countCruises(int n, int m, int s, int t, long k, int[][] lanes) {
        long[][] table = new long[n][n];
        for (int[] lane : lanes) table[lane[0] - 1][lane[1] - 1] = table[lane[1] - 1][lane[0] - 1] = 1;
        s--;
        t--;
        long[] degree = new long[n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) degree[i] += table[i][j];
        if (k == 0) return s == t ? 1 : 0;
        if (k == 1) return table[s][t];
        long[][] state = new long[2 * n][1];
        for (int i = 0; i < n; i++) {
            long value = 0;
            for (int j = 0; j < n; j++) value += table[i][j] * table[j][t];
            if (i == t) value -= degree[t];
            state[i][0] = value % MOD;
            state[n + i][0] = table[i][t];
        }
        if (k == 2) return state[s][0];
        long[][] step = new long[2 * n][2 * n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) step[i][j] = table[i][j];
            step[i][n + i] = (1 - degree[i] + MOD) % MOD;
            step[n + i][i] = 1;
        }
        for (long left = k - 2; left > 0;) {
            if ((left & 1) == 1) state = times(step, state);
            left >>= 1;  // viz: bit
            if (left > 0) step = times(step, step);
        }
        return state[s][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        long k = in.nextLong();
        int[][] lanes = new int[m][2];
        for (int i = 0; i < m; i++) {
            lanes[i][0] = in.nextInt();
            lanes[i][1] = in.nextInt();
        }
        System.out.println(countCruises(n, m, s, t, k, lanes));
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
