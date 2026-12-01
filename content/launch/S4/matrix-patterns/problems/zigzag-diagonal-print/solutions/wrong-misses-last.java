import java.io.*;
import java.util.*;

// Mistake: there are n + m - 1 diagonals, numbered 0 .. n + m - 2, but the loop stops at
// d < n + m - 2, so the last diagonal (the bottom-right cell) is never printed.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int d = 0; d < n + m - 2; d++) {
            StringBuilder line = new StringBuilder();
            if (d % 2 == 0) {
                for (int i = Math.min(d, n - 1), j = d - i; i >= 0 && j < m; i--, j++) {
                    if (line.length() > 0) line.append(' ');
                    line.append(g[i][j]);
                }
            } else {
                for (int j = Math.min(d, m - 1), i = d - j; i < n && j >= 0; i++, j--) {
                    if (line.length() > 0) line.append(' ');
                    line.append(g[i][j]);
                }
            }
            out.append(line).append('\n');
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
