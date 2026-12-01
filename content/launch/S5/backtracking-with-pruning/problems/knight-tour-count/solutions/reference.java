import java.io.*;
import java.util.*;

public class Main {
    static final int[] DR = {-2, -2, -1, -1, 1, 1, 2, 2};
    static final int[] DC = {-1, 1, -2, 2, -2, 2, -1, 1};

    static boolean[][] visited;  // squares on the path (blocked squares count as visited)
    static int[][] deg;          // unvisited free squares one knight move away
    static int[][][][] jumps;    // jumps[r][c][k] = {nr, nc}: the free squares one knight move away
    static int dead = 0;         // unvisited free squares with deg 0

    static void visit(int r, int c) {
        // Choose (r, c): mark it and tell its neighbours that one of their free neighbours is gone.
        visited[r][c] = true;
        if (deg[r][c] == 0) dead--;
        for (int[] j : jumps[r][c]) {
            deg[j[0]][j[1]]--;
            if (deg[j[0]][j[1]] == 0 && !visited[j[0]][j[1]]) dead++;
        }
    }

    static void unvisit(int r, int c) {
        // Unchoose (r, c): exactly undo visit(r, c), in reverse order.
        for (int[] j : jumps[r][c]) {
            if (deg[j[0]][j[1]] == 0 && !visited[j[0]][j[1]]) dead--;
            deg[j[0]][j[1]]++;
        }
        if (deg[r][c] == 0) dead++;
        visited[r][c] = false;
    }

    // The knight stands on (r, c); left free squares are still unvisited.
    // Return how many ways it can visit all of them, each exactly once.
    static long countTours(int r, int c, int left) {
        if (left == 0) return 1;  // viz: base
        // Dead-square check: an unvisited square with no unvisited neighbour can only be
        // entered from (r, c) and never left, so it must be the very last square.
        if (left > 1 && dead > 0) return 0;  // viz: prune
        long total = 0;
        for (int[] j : jumps[r][c]) {
            int nr = j[0], nc = j[1];
            if (!visited[nr][nc]) {
                visit(nr, nc);
                long sub = countTours(nr, nc, left - 1);
                total += sub;  // viz: back
                unvisit(nr, nc);
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int rows = in.nextInt(), cols = in.nextInt(), sr = in.nextInt(), sc = in.nextInt();
            String[] grid = new String[rows];
            for (int r = 0; r < rows; r++) grid[r] = in.next();
            visited = new boolean[rows][cols];
            deg = new int[rows][cols];
            jumps = new int[rows][cols][][];
            int freeCount = 0;
            dead = 0;
            for (int r = 0; r < rows; r++)
                for (int c = 0; c < cols; c++) {
                    visited[r][c] = grid[r].charAt(c) == '#';
                    List<int[]> list = new ArrayList<>();
                    if (grid[r].charAt(c) == '.') {
                        freeCount++;
                        for (int k = 0; k < 8; k++) {
                            int nr = r + DR[k], nc = c + DC[k];
                            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr].charAt(nc) == '.')
                                list.add(new int[]{nr, nc});
                        }
                    }
                    jumps[r][c] = list.toArray(new int[0][]);
                }
            for (int r = 0; r < rows; r++)
                for (int c = 0; c < cols; c++) {
                    deg[r][c] = jumps[r][c].length;
                    if (grid[r].charAt(c) == '.' && deg[r][c] == 0) dead++;
                }
            visit(sr, sc);
            out.append(countTours(sr, sc, freeCount - 1)).append('\n');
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
