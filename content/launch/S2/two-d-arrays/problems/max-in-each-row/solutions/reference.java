import java.io.*;
import java.util.*;

public class Main {
    // The column (from 0) of the biggest value in row. On a tie, the first one wins.
    static int firstMaxIndex(int[] row) {
        int bestC = 0;
        for (int c = 1; c < row.length; c++) {
            if (row[c] > row[bestC]) {
                bestC = c;  // viz: newmax
            }
        }
        return bestC;
    }

    // cols[r] is the first max column of row r. Return {row, column} of the biggest cell,
    // the first one in row-major order on a tie.
    static int[] overallBest(int[][] g, int[] cols) {
        int bestR = 0;
        int bestC = cols[0];
        for (int r = 1; r < g.length; r++) {
            int c = cols[r];
            if (g[r][c] > g[bestR][bestC]) {
                bestR = r;
                bestC = c;  // viz: newbest
            }
        }
        return new int[] {bestR, bestC};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[] cols = new int[n];
        StringBuilder out = new StringBuilder();
        for (int r = 0; r < n; r++) {
            int c = firstMaxIndex(g[r]);
            cols[r] = c;  // viz: rowdone
            out.append(g[r][c]).append(' ').append(c + 1).append('\n');
        }
        int[] best = overallBest(g, cols);
        out.append(best[0] + 1).append(' ').append(best[1] + 1).append('\n');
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
