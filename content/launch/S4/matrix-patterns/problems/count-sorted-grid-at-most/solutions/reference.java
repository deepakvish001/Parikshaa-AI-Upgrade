import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int x = in.nextInt();
            // Staircase from the bottom-left corner. In row i the cells g[i][0..j-1] are <= x.
            // Going up a row, the rows only get cheaper, so j never moves back to the left.
            int j = 0;
            int c = 0;   // at most n * m = 250000 cells: an int is enough
            for (int i = n - 1; i >= 0; i--) {
                while (j < m && g[i][j] <= x) j++;
                c += j;   // viz: row
            }
            out.append(c).append('\n');   // viz: query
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
