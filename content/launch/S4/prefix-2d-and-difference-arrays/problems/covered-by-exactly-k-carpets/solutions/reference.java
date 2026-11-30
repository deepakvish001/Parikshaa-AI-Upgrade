import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), t = in.nextInt();
        // D has 1 spare row and column on each side (indexes 0..n + 1 and 0..m + 1),
        // so D[r2 + 1][c2 + 1] exists even when a sheet reaches the last row or column.
        int[][] D = new int[n + 2][m + 2];
        for (int s = 0; s < k; s++) {
            int r1 = in.nextInt(), c1 = in.nextInt(), r2 = in.nextInt(), c2 = in.nextInt();
            D[r1][c1] += 1;
            D[r1][c2 + 1] -= 1;
            D[r2 + 1][c1] -= 1;
            D[r2 + 1][c2 + 1] += 1;   // viz: sheet
        }
        long exact = 0;     // cells under exactly t sheets
        long covered = 0;   // cells under at least 1 sheet
        for (int i = 1; i <= n; i++) {
            // 2D prefix sum of row i; after it, D[i][j] is the number of sheets on cell (i, j).
            int rowExact = 0, rowCovered = 0;
            for (int j = 1; j <= m; j++) {
                D[i][j] += D[i][j - 1] + D[i - 1][j] - D[i - 1][j - 1];
                if (D[i][j] == t) rowExact++;
                if (D[i][j] > 0) rowCovered++;
            }
            exact += rowExact;
            covered += rowCovered;   // viz: row
        }
        System.out.println(exact + " " + covered);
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
