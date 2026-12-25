import java.io.*;
import java.util.*;

public class Main {
    static int walk(int[][] g, int[][] memo, int x, int y) {
        if (memo[x][y] != 0) return memo[x][y];
        int[] dx = {-1, 1, 0, 0}, dy = {0, 0, -1, 1};
        int best = 1;
        for (int k = 0; k < 4; k++) {
            int p = x + dx[k], q = y + dy[k];
            if (p >= 0 && p < g.length && q >= 0 && q < g[0].length && g[p][q] > g[x][y]) {
                best = Math.max(best, 1 + walk(g, memo, p, q));
            }
        }
        memo[x][y] = best;  // viz: done
        return best;
    }

    // Return the largest number of plots in one walk.
    static int longestClimb(int[][] grid) {
        int[][] memo = new int[grid.length][grid[0].length];
        int answer = 0;
        for (int x = 0; x < grid.length; x++)
            for (int y = 0; y < grid[0].length; y++) answer = Math.max(answer, walk(grid, memo, x, y));
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        int c = in.nextInt();
        int[][] grid = new int[r][c];
        for (int x = 0; x < r; x++)
            for (int y = 0; y < c; y++) grid[x][y] = in.nextInt();
        System.out.println(longestClimb(grid));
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
