import java.io.*;
import java.util.*;

public class Main {
    // Change the patch of (row, col) to colour and return the grid.
    static int[][] repaint(int[][] grid, int row, int col, int colour) {
        int old = grid[row][col];
        if (old == colour) return grid;
        int rows = grid.length, cols = grid[0].length;
        grid[row][col] = colour;
        int[] todo = new int[rows * cols];
        int top = 0;
        todo[top++] = row * cols + col;
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        while (top > 0) {
            int cell = todo[--top];  // viz: take
            for (int d = 0; d < 4; d++) {
                int nr = cell / cols + dr[d], nc = cell % cols + dc[d];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == old) {
                    grid[nr][nc] = colour;
                    todo[top++] = nr * cols + nc;
                }
            }
        }
        return grid;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt();
        int[][] grid = new int[rows][cols];
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++) grid[i][j] = in.nextInt();
        int row = in.nextInt(), col = in.nextInt(), colour = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int[] line : repaint(grid, row, col, colour)) {
            for (int j = 0; j < cols; j++) out.append(j > 0 ? " " : "").append(line[j]);
            out.append('\n');
        }
        System.out.print(out);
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
