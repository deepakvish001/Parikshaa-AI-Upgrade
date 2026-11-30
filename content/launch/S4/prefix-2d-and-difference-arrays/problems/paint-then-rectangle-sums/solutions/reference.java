import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        // D: the 2D difference grid. It has 1 spare row and column (indexes 0..n + 1 and 0..m + 1),
        // so D[r2 + 1][c2 + 1] exists even when a throw reaches the last row or column.
        long[][] D = new long[n + 2][m + 2];
        for (int t = 0; t < k; t++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
            long v = in.nextLong();
            D[r1][c1] += v;
            D[r1][c2 + 1] -= v;
            D[r2 + 1][c1] -= v;
            D[r2 + 1][c2 + 1] += v;   // viz: paint
        }
        // g[i][j]: the paint on tile (i, j), the 2D prefix sum of D.
        // P[i][j]: the paint on all tiles of rows 1..i and columns 1..j, the 2D prefix sum of g.
        // Row 0 and column 0 of both are 0.
        long[][] g = new long[n + 1][m + 1], P = new long[n + 1][m + 1];
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) g[i][j] = D[i][j] + g[i - 1][j] + g[i][j - 1] - g[i - 1][j - 1];
            for (int j = 1; j <= m; j++) P[i][j] = g[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];   // viz: row
        }
        StringBuilder out = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
            long ans = P[r2][c2] - P[r1 - 1][c2] - P[r2][c1 - 1] + P[r1 - 1][c1 - 1];
            out.append(ans).append('\n');   // viz: query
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
