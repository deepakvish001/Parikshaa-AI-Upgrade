import java.io.*;
import java.util.*;

// Mistake: uses row 0 and column 0 as the notebook but keeps no separate flags for them. Every 0,
// even one in row 0 or column 0, marks a[i][0] and a[0][j], and at the end the single cell a[0][0]
// decides both "clear row 0" and "clear column 0". A 0 only in row 0 also wipes column 0.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] a = new long[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) a[i][j] = in.nextLong();
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (a[i][j] == 0) {
                    a[i][0] = 0;
                    a[0][j] = 0;
                }
        for (int i = 1; i < n; i++)
            for (int j = 1; j < m; j++)
                if (a[i][0] == 0 || a[0][j] == 0) a[i][j] = 0;
        if (a[0][0] == 0) {
            Arrays.fill(a[0], 0);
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
