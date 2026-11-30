import java.io.*;
import java.util.*;

public class Main {
    // Return a new grid with the rows of g in the opposite order: the last row first.
    static int[][] flipUpsideDown(int[][] g) {
        int n = g.length;
        int[][] f = new int[n][];
        int j = 0;
        for (int r = n - 1; r >= 0; r--) {
            f[j] = g[r].clone();  // viz: takerow
            j++;
        }
        return f;
    }

    // Return a new grid where every row of g is read from right to left.
    static int[][] mirrorLeftRight(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[][] mir = new int[n][m];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                mir[r][c] = g[r][m - 1 - c];  // viz: mirror
            }
        }
        return mir;
    }

    static void printGrid(int[][] a, StringBuilder out) {
        for (int[] row : a) {
            for (int c = 0; c < row.length; c++) {
                if (c > 0) out.append(' ');
                out.append(row[c]);
            }
            out.append('\n');
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        StringBuilder out = new StringBuilder();
        printGrid(flipUpsideDown(g), out);
        printGrid(mirrorLeftRight(g), out);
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
