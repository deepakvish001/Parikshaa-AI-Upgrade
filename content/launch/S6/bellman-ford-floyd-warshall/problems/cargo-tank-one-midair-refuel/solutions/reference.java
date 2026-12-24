import java.io.*;
import java.util.*;

public class Main {
    static long[] smallestTanks(int n, int[][] legs, int[][] queries) {
        long INF = 1000000000000L;
        long[][] d = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(d[i], INF);
            d[i][i] = 0;
        }
        for (int[] l : legs) d[l[0] - 1][l[1] - 1] = Math.min(d[l[0] - 1][l[1] - 1], l[2]);
        for (int k = 0; k < n; k++) {
            final int middle = k;  // viz: middle
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], Math.max(d[i][middle], d[middle][j]));
        }
        long[] found = new long[queries.length];
        for (int t = 0; t < queries.length; t++) {
            int a = queries[t][0] - 1, b = queries[t][1] - 1;
            long best = a == b ? 0 : INF;
            for (int[] l : legs) best = Math.min(best, Math.max(d[a][l[0] - 1], d[l[1] - 1][b]));
            found[t] = best < INF ? best : -1;  // viz: trip
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] legs = new int[m][3];
        for (int[] l : legs) for (int j = 0; j < 3; j++) l[j] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] x : queries) for (int j = 0; j < 2; j++) x[j] = in.nextInt();
        for (long x : smallestTanks(n, legs, queries)) System.out.println(x);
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
