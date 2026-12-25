import java.io.*;
import java.util.*;

public class Main {
    // Every row of grid is sorted. Return the median of all the values.
    static int middleScore(int[][] grid) {
        int need = grid.length * grid[0].length / 2 + 1;
        int lo = grid[0][0], hi = grid[0][grid[0].length - 1];
        for (int[] row : grid) {
            lo = Math.min(lo, row[0]);
            hi = Math.max(hi, row[row.length - 1]);
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            int total = 0;
            for (int[] row : grid) {
                int left = 0, right = row.length;
                while (left < right) {
                    int m = (left + right) / 2;
                    if (row[m] <= mid) left = m + 1;
                    else right = m;
                }
                total += left;
            }
            boolean low = total < need;  // viz: count
            if (low) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        int[][] grid = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) grid[i][j] = in.nextInt();
        System.out.println(middleScore(grid));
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
