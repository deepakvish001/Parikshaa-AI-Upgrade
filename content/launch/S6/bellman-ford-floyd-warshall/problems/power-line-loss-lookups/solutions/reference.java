import java.io.*;
import java.util.*;

public class Main {
    static long[] lossAnswers(int n, int[][] lines, int[][] queries) {
        long INF = 1000000000000L;
        long[][] d = new long[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(d[i], INF);
            d[i][i] = 0;
        }
        for (int[] l : lines) {
            int u = l[0] - 1, v = l[1] - 1;
            if (l[2] < d[u][v]) d[u][v] = d[v][u] = l[2];
        }
        for (int k = 0; k < n; k++)
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    if (d[i][k] + d[k][j] < d[i][j]) {
                        d[i][j] = d[i][k] + d[k][j];  // viz: shorter
                    }
        long[] answers = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            long x = d[queries[i][0] - 1][queries[i][1] - 1];
            answers[i] = x < INF ? x : -1;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] lines = new int[m][3];
        for (int[] l : lines) for (int j = 0; j < 3; j++) l[j] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int[] x : queries) for (int j = 0; j < 2; j++) x[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : lossAnswers(n, lines, queries)) out.append(x).append('\n');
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
