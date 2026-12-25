import java.io.*;
import java.util.*;

public class Main {
    // grid has r rows of c colours. Return true or false.
    static boolean isStriped(int r, int c, int[][] grid) {
        for (int i = 1; i < r; i++) {
            for (int j = 1; j < c; j++) {
                boolean same = grid[i][j] == grid[i - 1][j - 1];  // viz: look
                if (!same) return false;
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[][] grid = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) grid[i][j] = in.nextInt();
        System.out.println(isStriped(r, c, grid) ? "YES" : "NO");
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
