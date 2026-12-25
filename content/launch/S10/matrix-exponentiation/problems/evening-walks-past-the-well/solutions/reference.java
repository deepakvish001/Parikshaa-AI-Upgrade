import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long walks(long[][] matrix, long L, int s, int t) {
        int n = matrix.length;
        long[] row = new long[n];
        row[s] = 1;
        while (L > 0) {
            if ((L & 1) == 1) {
                long[] out = new long[n];
                for (int i = 0; i < n; i++)
                    for (int j = 0; j < n; j++) out[j] = (out[j] + row[i] * matrix[i][j]) % MOD;
                row = out;
            }
            long[][] square = new long[n][n];
            for (int i = 0; i < n; i++)
                for (int k = 0; k < n; k++)
                    for (int j = 0; j < n; j++) square[i][j] = (square[i][j] + matrix[i][k] * matrix[k][j]) % MOD;
            matrix = square;
            L >>= 1;  // viz: bit
        }
        return row[t];
    }

    // plots are numbered from 1; each edge is {u, v}.
    static long countWalks(int n, int[][] edges, long L, int s, int t, int w) {
        long[][] every = new long[n][n];
        for (int[] e : edges) every[e[0] - 1][e[1] - 1]++;
        long[][] dry = new long[n][];
        for (int i = 0; i < n; i++) dry[i] = every[i].clone();
        for (int i = 0; i < n; i++) {
            dry[i][w - 1] = 0;
            dry[w - 1][i] = 0;
        }
        long total = walks(every, L, s - 1, t - 1);
        long avoiding = walks(dry, L, s - 1, t - 1);
        return (total - avoiding + MOD) % MOD;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long L = in.nextLong();
        int s = in.nextInt(), t = in.nextInt(), w = in.nextInt();
        int[][] edges = new int[m][2];
        for (int i = 0; i < m; i++) {
            edges[i][0] = in.nextInt();
            edges[i][1] = in.nextInt();
        }
        System.out.println(countWalks(n, edges, L, s, t, w));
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
