import java.io.*;
import java.util.*;

public class Main {
    // Update grid after k whistles.
    static void turnCards(int[][] grid, long k) {
        int n = grid.length, m = grid[0].length;
        for (int d = 0; d < Math.min(n, m) / 2; d++) {
            int len = 2 * (n - 2 * d) + 2 * (m - 2 * d) - 4;
            int[] rs = new int[len], cs = new int[len], vals = new int[len];
            int p = 0;
            for (int c = d; c < m - d; c++) { rs[p] = d; cs[p++] = c; }
            for (int r = d + 1; r < n - d; r++) { rs[p] = r; cs[p++] = m - 1 - d; }
            for (int c = m - 2 - d; c >= d; c--) { rs[p] = n - 1 - d; cs[p++] = c; }
            for (int r = n - 2 - d; r > d; r--) { rs[p] = r; cs[p++] = d; }
            for (int i = 0; i < len; i++) vals[i] = grid[rs[i]][cs[i]];
            int shift = (int) (d % 2 == 0 ? k % len : (len - k % len) % len);
            for (int i = 0; i < len; i++) {
                int j = (i + shift) % len;
                grid[rs[j]][cs[j]] = vals[i];  // viz: move
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        int[][] grid = new int[n][m];
        for (int[] row : grid)
            for (int c = 0; c < m; c++) row[c] = in.nextInt();
        turnCards(grid, k);
        StringBuilder sb = new StringBuilder();
        for (int[] row : grid) {
            for (int v : row) sb.append(v).append(' ');
            sb.append('\n');
        }
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
