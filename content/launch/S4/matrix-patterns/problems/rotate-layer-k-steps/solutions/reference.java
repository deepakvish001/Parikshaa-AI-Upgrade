import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        int[][] grid = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) grid[i][j] = in.nextInt();
        int rings = (Math.min(n, m) + 1) / 2;   // a middle row, column or tile is a ring too
        int[] ci = new int[2 * (n + m)], cj = new int[2 * (n + m)];
        for (int t = 0; t < rings; t++) {
            int top = t, left = t, bottom = n - 1 - t, right = m - 1 - t;
            int L = 0;   // (ci[p], cj[p]) is place p of ring t, clockwise from its top-left tile
            for (int j = left; j <= right; j++) { ci[L] = top; cj[L++] = j; }
            for (int i = top + 1; i <= bottom; i++) { ci[L] = i; cj[L++] = right; }
            if (top < bottom)   // a ring that is 1 row has no separate bottom side
                for (int j = right - 1; j >= left; j--) { ci[L] = bottom; cj[L++] = j; }
            if (left < right)   // a ring that is 1 column has no separate left side
                for (int i = bottom - 1; i > top; i--) { ci[L] = i; cj[L++] = left; }
            int[] ring = new int[L];
            for (int p = 0; p < L; p++) ring[p] = grid[ci[p]][cj[p]];   // viz: read
            int s = (int) (k % L);
            int[] moved = new int[L]; for (int p = 0; p < L; p++) moved[p] = ring[(p - s + L) % L];   // viz: shift
            for (int p = 0; p < L; p++) grid[ci[p]][cj[p]] = moved[p];
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            StringBuilder line = new StringBuilder();
            for (int j = 0; j < m; j++) {
                if (j > 0) line.append(' ');
                line.append(grid[i][j]);
            }
            out.append(line).append('\n');   // viz: row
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
