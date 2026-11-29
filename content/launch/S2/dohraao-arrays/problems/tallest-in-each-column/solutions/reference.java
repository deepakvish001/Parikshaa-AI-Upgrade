import java.io.*;
import java.util.*;

public class Main {
    // For each column, walk down its rows and keep the box row of the tallest; strict > keeps the first.
    static int[] tallestRows(int[][] g, int n, int m) {
        int[] ans = new int[m];
        for (int c = 0; c < m; c++) {
            int best = 0;
            for (int r = 1; r < n; r++) {
                if (g[r][c] > g[best][c]) {  // viz: check
                    best = r;
                }
            }
            ans[c] = best + 1;  // viz: pick
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[] ans = tallestRows(g, n, m);
        StringBuilder out = new StringBuilder();
        for (int c = 0; c < m; c++) {
            if (c > 0) out.append(' ');
            out.append(ans[c]);
        }
        System.out.println(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
