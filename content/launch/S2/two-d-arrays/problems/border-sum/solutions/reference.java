import java.io.*;
import java.util.*;

public class Main {
    // The first and the last row count whole; every middle row counts only its two end cells.
    // When n == 1 the first row is also the last, and when m == 1 the two ends are one cell.
    static long borderSum(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        long total = 0;
        for (int r = 0; r < n; r++) {
            if (r == 0 || r == n - 1) {
                for (int c = 0; c < m; c++) {
                    total += g[r][c];  // viz: full
                }
            } else {
                total += g[r][0];  // viz: left
                if (m > 1) {
                    total += g[r][m - 1];  // viz: right
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        System.out.println(borderSum(g));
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
