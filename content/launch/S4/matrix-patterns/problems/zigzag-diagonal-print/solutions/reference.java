import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        // Diagonal d holds the cells with i + j = d, for d = 0 .. n + m - 2.
        for (int d = 0; d <= n + m - 2; d++) {
            StringBuilder line = new StringBuilder();
            if (d % 2 == 0) {
                // Up-right: start at the lowest cell of the diagonal, then row - 1, column + 1.
                int i = Math.min(d, n - 1);
                int j = d - i;  // viz: up
                while (i >= 0 && j < m) {
                    if (line.length() > 0) line.append(' ');
                    line.append(g[i][j]);
                    i--;
                    j++;
                }
            } else {
                // Down-left: start at the rightmost cell of the diagonal, then row + 1, column - 1.
                int j = Math.min(d, m - 1);
                int i = d - j;  // viz: down
                while (i < n && j >= 0) {
                    if (line.length() > 0) line.append(' ');
                    line.append(g[i][j]);
                    i++;
                    j--;
                }
            }
            out.append(line).append('\n');  // viz: done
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
