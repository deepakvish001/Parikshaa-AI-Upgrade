import java.io.*;
import java.util.*;

// Walks all 4 sides of every ring with no check for a ring that is 1 row or 1 column.
// Such a ring gets its tiles listed twice (once going right, once coming back), so its
// length is wrong and the write-back mixes the two copies.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        int[][] grid = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) grid[i][j] = in.nextInt();
        int rings = (Math.min(n, m) + 1) / 2;
        int[] ci = new int[4 * (n + m)], cj = new int[4 * (n + m)];
        for (int t = 0; t < rings; t++) {
            int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
            int L = 0;
            for (int j = left; j <= right; j++) { ci[L] = top; cj[L++] = j; }
            for (int i = top + 1; i <= bottom; i++) { ci[L] = i; cj[L++] = right; }
            for (int j = right - 1; j >= left; j--) { ci[L] = bottom; cj[L++] = j; }
            for (int i = bottom - 1; i > top; i--) { ci[L] = i; cj[L++] = left; }
            int[] ring = new int[L];
            for (int p = 0; p < L; p++) ring[p] = grid[ci[p]][cj[p]];
            int s = (int) (k % L);
            for (int p = 0; p < L; p++) grid[ci[p]][cj[p]] = ring[(p - s + L) % L];
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < m; j++) {
                if (j > 0) out.append(' ');
                out.append(grid[i][j]);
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
