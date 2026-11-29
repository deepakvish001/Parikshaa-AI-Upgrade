import java.io.*;
import java.util.*;

public class Main {
    // Staircase walk. Columns j .. m - 1 are 1 in the best row so far, so that row has m - j ones.
    // A later row can only win if it also has a 1 at column j - 1; then we push j further left.
    static int rowWithMostOnes(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int j = m;
        int best = -1;
        for (int i = 0; i < n; i++) {
            if (j > 0 && g[i][j - 1] == 1) {
                while (j > 0 && g[i][j - 1] == 1) {
                    j--;  // viz: left
                }
                best = i + 1;  // viz: best
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int m = in.nextInt();
            int[][] g = new int[n][m];
            for (int i = 0; i < n; i++)
                for (int c = 0; c < m; c++) g[i][c] = in.nextInt();
            out.append(rowWithMostOnes(g)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.nextLong().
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
