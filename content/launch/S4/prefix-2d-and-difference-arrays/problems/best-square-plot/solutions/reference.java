import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        // Rows and columns are 1-based; row 0 and column 0 are a border of zeros.
        // A total can reach 10^6 * 10^9 = 10^15 in size, so everything is long.
        long[][] a = new long[n + 1][m + 1];
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++) a[i][j] = in.nextLong();
        long[][] P = new long[n + 1][m + 1];
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++)
                P[i][j] = a[i][j] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];  // viz: build
        // The first square, top-left (1, 1), is the starting best: a real square, not 0.
        long best = P[k][k];
        int br = 1, bc = 1;
        // The last top-left row is n - k + 1 and the last column m - k + 1.
        for (int r = 1; r <= n - k + 1; r++) {
            for (int c = 1; c <= m - k + 1; c++) {
                int r2 = r + k - 1, c2 = c + k - 1;
                long total = P[r2][c2] - P[r - 1][c2] - P[r2][c - 1] + P[r - 1][c - 1];  // viz: square
                if (total > best) {  // strictly larger: on a tie the earlier row, then column, stays
                    best = total;
                    br = r; bc = c;  // viz: better
                }
            }
        }
        System.out.println(best + " " + br + " " + bc);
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
