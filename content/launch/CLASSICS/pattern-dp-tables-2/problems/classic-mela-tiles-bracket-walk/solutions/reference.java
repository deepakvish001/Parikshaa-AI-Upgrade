import java.io.*;
import java.util.*;

public class Main {
    // Return true if some right/down path is balanced.
    static boolean balancedPath(char[][] grid) {
        int m = grid.length, n = grid[0].length;
        int top = m + n;
        boolean[][] reach = new boolean[n][top + 1];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                boolean[] now = new boolean[top + 1];
                int step = grid[i][j] == '(' ? 1 : -1;
                for (int c = 0; c <= top; c++) {
                    boolean before = reach[j][c] || (j > 0 && reach[j - 1][c]) || (i == 0 && j == 0 && c == 0);
                    if (before && c + step >= 0 && c + step <= top) now[c + step] = true;
                }
                reach[j] = now;  // viz: stall
            }
        }
        return reach[n - 1][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int m = in.nextInt();
            in.nextInt();
            char[][] grid = new char[m][];
            for (int i = 0; i < m; i++) grid[i] = in.next().toCharArray();
            System.out.println(balancedPath(grid) ? "YES" : "NO");
        }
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
