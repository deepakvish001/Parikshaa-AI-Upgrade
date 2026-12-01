import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] a = new long[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) a[i][j] = in.nextLong();
        // Answer 2 questions first, before any cell changes: does row 0 / column 0 hold an original 0?
        boolean row0 = false, col0 = false;
        for (int j = 0; j < m; j++)
            if (a[0][j] == 0) row0 = true;
        for (int i = 0; i < n; i++)
            if (a[i][0] == 0) col0 = true;  // viz: flags
        // Use row 0 and column 0 as the notebook: an original 0 at (i, j) marks a[i][0] and a[0][j].
        for (int i = 1; i < n; i++)
            for (int j = 1; j < m; j++)
                if (a[i][j] == 0) {
                    a[i][0] = 0;
                    a[0][j] = 0;  // viz: mark
                }
        // Clear the marked rows and columns, but leave row 0 and column 0 for last: they hold the marks.
        for (int i = 1; i < n; i++)
            if (a[i][0] == 0) {
                Arrays.fill(a[i], 0);  // viz: row
            }
        for (int j = 1; j < m; j++)
            if (a[0][j] == 0) {  // viz: col
                for (int i = 1; i < n; i++) a[i][j] = 0;
            }
        if (row0) {
            Arrays.fill(a[0], 0);  // viz: top
        }
        if (col0) {  // viz: left
            for (int i = 0; i < n; i++) a[i][0] = 0;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (j > 0) out.append(' ');
                out.append(a[i][j]);
            }
            out.append('\n');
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
