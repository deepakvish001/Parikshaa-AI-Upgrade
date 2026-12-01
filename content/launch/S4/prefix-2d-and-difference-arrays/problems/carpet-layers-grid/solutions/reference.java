import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        // D has 1 spare row and column on each side (indexes 0..n + 1 and 0..m + 1),
        // so D[r2 + 1][c2 + 1] exists even when a carpet reaches the last row or column.
        // The thickest tile is at most 10^5 * 1000 = 10^8, so int is enough.
        int[][] D = new int[n + 2][m + 2];
        for (int t = 0; t < k; t++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt(), v = in.nextInt();
            D[r1][c1] += v;
            D[r1][c2 + 1] -= v;
            D[r2 + 1][c1] -= v;
            D[r2 + 1][c2 + 1] += v;   // viz: carpet
        }
        // 2D prefix sum of D, row by row: after row i, D[i][j] is the thickness on tile (i, j).
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
            }
            for (int j = 1; j <= m; j++) {
                if (j > 1) out.append(' ');
                out.append(D[i][j]);
            }
            out.append('\n');   // viz: row
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
