import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        // Staircase from the bottom-left corner. Rows fall to the right, columns fall downwards.
        int i = n - 1, j = 0;
        int count = 0;  // at most n * m = 2 * 10^5, so int is enough
        while (i >= 0 && j < m) {
            if (g[i][j] < 0) {
                // g[i][j] is negative, so is everything to its right in row i.
                count += m - j;  // viz: neg
                i--;
            } else {
                // g[i][j] >= 0, so is everything above it in column j: no negatives left there.
                j++;  // viz: move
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
