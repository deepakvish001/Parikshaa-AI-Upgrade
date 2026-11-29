import java.io.*;
import java.util.*;

public class Main {
    // t has m rows and n columns. The cell in row r, column c of g goes to row c, column r of t.
    static int[][] transpose(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[][] t = new int[m][n];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                t[c][r] = g[r][c];  // viz: copy
            }
        }
        return t;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[][] t = transpose(g);
        StringBuilder out = new StringBuilder();
        for (int[] row : t) {
            for (int k = 0; k < row.length; k++) {
                if (k > 0) out.append(' ');
                out.append(row[k]);
            }
            out.append('\n');
        }
        System.out.print(out);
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
