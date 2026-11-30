import java.io.*;
import java.util.*;

public class Main {
    // Up, down, left, right as (row change, column change).
    static final int[] DR = {-1, 1, 0, 0};
    static final int[] DC = {0, 0, -1, 1};

    // A land cell is lone when none of its 4 neighbours inside the map is land.
    static int countLone(char[][] g) {
        int n = g.length;
        int m = g[0].length;
        int lone = 0;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                if (g[r][c] != '#') continue;
                int friends = 0;
                for (int k = 0; k < 4; k++) {
                    int nr = r + DR[k];
                    int nc = c + DC[k];
                    if (nr >= 0 && nr < n && nc >= 0 && nc < m && g[nr][nc] == '#') friends++;
                }
                if (friends == 0) {
                    lone++;  // viz: lone
                }
            }
        }
        return lone;
    }

    // A cell is on the border when it is in the first or last row (n) or the first or last column (m).
    static int countBorder(char[][] g) {
        int n = g.length;
        int m = g[0].length;
        int border = 0;
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                if (g[r][c] == '#' && (r == 0 || r == n - 1 || c == 0 || c == m - 1)) {
                    border++;  // viz: border
                }
            }
        }
        return border;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        char[][] g = new char[n][];
        for (int r = 0; r < n; r++) g[r] = in.next().toCharArray();
        System.out.println(countLone(g) + " " + countBorder(g));
    }
}

// Reads input fast. You only call in.nextInt() / in.next().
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
