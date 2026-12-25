import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long[][] times(long[][] x, long[][] y) {
        int n = x.length;
        long[][] z = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < n; k++)
                for (int j = 0; j < n; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
        return z;
    }

    // fountains are numbered from 1; each edge is {u, v, r}.
    static long totalArches(int n, int[][] edges, long L, int s, int t) {
        long[][] A = new long[n][n], D = new long[n][n];
        for (int[] e : edges) {
            A[e[0] - 1][e[1] - 1]++;
            D[e[0] - 1][e[1] - 1] += e[2];
        }
        long[] ways = new long[n], arches = new long[n];
        ways[s - 1] = 1;
        for (; L > 0; L >>= 1) {
            if ((L & 1) == 1) {
                long[] newWays = new long[n], newArches = new long[n];
                for (int j = 0; j < n; j++) {
                    for (int i = 0; i < n; i++) {
                        newWays[j] = (newWays[j] + ways[i] * A[i][j]) % MOD;
                        newArches[j] = (newArches[j] + ways[i] * D[i][j] + arches[i] * A[i][j] % MOD) % MOD;
                    }  // viz: cell
                }
                ways = newWays;
                arches = newArches;
            }
            long[][] left = times(A, D), right = times(D, A);
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) D[i][j] = (left[i][j] + right[i][j]) % MOD;
            A = times(A, A);
        }
        return arches[t - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long L = in.nextLong();
        int s = in.nextInt(), t = in.nextInt();
        int[][] edges = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int k = 0; k < 3; k++) edges[i][k] = in.nextInt();
        System.out.println(totalArches(n, edges, L, s, t));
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
