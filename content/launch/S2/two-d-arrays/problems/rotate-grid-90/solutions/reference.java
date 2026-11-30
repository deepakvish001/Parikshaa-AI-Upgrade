import java.io.*;
import java.util.*;

public class Main {
    // The new grid has m rows and n columns. New row i is old column i, read from the bottom up,
    // so new cell (i, j) comes from old cell (n - 1 - j, i).
    static int[][] rotateClockwise(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[][] res = new int[m][n];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                res[i][j] = g[n - 1 - j][i];  // viz: place
            }
        }
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[][] res = rotateClockwise(g);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            for (int j = 0; j < res[i].length; j++) {
                if (j > 0) out.append(' ');
                out.append(res[i][j]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.nextLong().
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
