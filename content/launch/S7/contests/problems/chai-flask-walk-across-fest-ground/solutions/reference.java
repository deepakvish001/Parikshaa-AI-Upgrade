import java.io.*;
import java.util.*;

public class Main {
    static int bestHeat(int[][] grid, int s, int h) {
        int cols = grid[0].length;
        long[] keep = new long[cols];
        long[] used = new long[cols];
        keep[0] = s;
        for (int[] row : grid) {
            long a = 0, b = 0;
            for (int j = 0; j < cols; j++) {
                long d = row[j];
                long x = Math.max(keep[j], a);
                long y = Math.max(used[j], b);
                a = (x > 0 && x + d > 0) ? Math.min(h, x + d) : 0;
                b = (y > 0 && y + d > 0) ? Math.min(h, y + d) : 0;
                b = Math.max(b, x);
                keep[j] = a; used[j] = b;  // viz: cell
            }
        }
        long best = Math.max(keep[cols - 1], used[cols - 1]);
        return best > 0 ? (int) best : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), s = in.nextInt(), h = in.nextInt();
        int[][] grid = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) grid[i][j] = in.nextInt();
        System.out.println(bestHeat(grid, s, h));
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
