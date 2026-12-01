import java.io.*;
import java.util.*;

public class Main {
    static final int[] DR = {-2, -2, -1, -1, 1, 1, 2, 2};
    static final int[] DC = {-1, 1, -2, 2, -2, 2, -1, 1};
    static int rows, cols;
    static char[][] grid;

    // Bug: counts every path that gets stuck (no free jump left), even when free squares
    // are still unvisited, instead of only the paths that cover every free square.
    static long countTours(int r, int c) {
        long total = 0;
        boolean moved = false;
        for (int k = 0; k < 8; k++) {
            int nr = r + DR[k], nc = c + DC[k];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == '.') {
                moved = true;
                grid[nr][nc] = 'v';
                total += countTours(nr, nc);
                grid[nr][nc] = '.';
            }
        }
        if (!moved) return 1;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            rows = in.nextInt();
            cols = in.nextInt();
            int sr = in.nextInt(), sc = in.nextInt();
            grid = new char[rows][];
            for (int r = 0; r < rows; r++) grid[r] = in.next().toCharArray();
            grid[sr][sc] = 'v';
            out.append(countTours(sr, sc)).append('\n');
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
