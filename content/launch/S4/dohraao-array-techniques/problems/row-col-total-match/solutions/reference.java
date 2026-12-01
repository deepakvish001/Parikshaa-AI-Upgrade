import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] g = new long[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextLong();
        // row[i] = total of row i, col[j] = total of column j. Up to 2 * 10^14 in size: long.
        long[] row = new long[n], col = new long[m];
        for (int i = 0; i < n; i++) {
            long total = 0;
            for (int j = 0; j < m; j++) total += g[i][j];
            row[i] = total;  // viz: row
        }
        for (int j = 0; j < m; j++) {
            long total = 0;
            for (int i = 0; i < n; i++) total += g[i][j];
            col[j] = total;  // viz: col
        }
        // Every cell (i, j) is a pair of 1 row total and 1 column total: compare them.
        long count = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (row[i] == col[j]) {
                    count++;  // viz: match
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
