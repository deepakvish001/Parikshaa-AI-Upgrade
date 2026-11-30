import java.io.*;
import java.util.*;

public class Main {
    // Up, down, left, right as (row change, column change).
    static final int[] dr = {-1, 1, 0, 0};
    static final int[] dc = {0, 0, -1, 1};

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        // Count the "peaks": cells bigger than every neighbour that exists.
        int peaks = 0;
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) {
                boolean peak = true;
                for (int k = 0; k < 4; k++) {
                    int nr = r + dr[k], nc = c + dc[k];
                    if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;   // outside the grid: skip
                    if (g[nr][nc] >= g[r][c]) peak = false;
                }
                if (peak) peaks++;
            }
        System.out.println("peaks " + peaks);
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
