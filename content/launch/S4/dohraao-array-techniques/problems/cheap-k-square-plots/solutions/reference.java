import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        long S = in.nextLong();
        // P[i][j] = the rent of rows 1..i and columns 1..j. Row 0 and column 0 stay 0.
        long[][] P = new long[n + 1][m + 1];
        for (int i = 1; i <= n; i++) {
            long run = 0;   // the rent of row i, columns 1..j
            for (int j = 1; j <= m; j++) {
                run += in.nextLong();
                P[i][j] = P[i - 1][j] + run;   // viz: row
            }
        }
        // The square with top-left (r, c) ends at (r + k - 1, c + k - 1); the last top-left
        // row is n - k + 1 and the last column m - k + 1.
        long count = 0;
        for (int r = 1; r <= n - k + 1; r++) {
            for (int c = 1; c <= m - k + 1; c++) {
                int r2 = r + k - 1, c2 = c + k - 1;
                long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];
                count += (total <= S) ? 1 : 0;   // viz: square
            }
        }
        System.out.println(count);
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
