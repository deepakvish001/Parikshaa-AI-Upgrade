import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        StringBuilder out = new StringBuilder();
        // Row sums: fix r, walk c.
        for (int r = 0; r < n; r++) {
            long s = 0;
            for (int c = 0; c < m; c++) s += g[r][c];
            out.append("row ").append(r).append(": ").append(s).append('\n');
        }
        // Column sums: fix c, walk r.
        for (int c = 0; c < m; c++) {
            long s = 0;
            for (int r = 0; r < n; r++) s += g[r][c];
            out.append("col ").append(c).append(": ").append(s).append('\n');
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
}
