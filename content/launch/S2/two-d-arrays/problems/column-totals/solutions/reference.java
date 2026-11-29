import java.io.*;
import java.util.*;

public class Main {
    // totals[c] is the total of column c: fix the column, walk down the rows.
    static int[] columnTotals(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[] totals = new int[m];
        for (int c = 0; c < m; c++) {
            for (int r = 0; r < n; r++) {
                totals[c] += g[r][c];  // viz: add
            }
        }
        return totals;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[] totals = columnTotals(g);
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < m; c++) {
            if (c > 0) out.append(' ');
            out.append(totals[c]);
        }
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
