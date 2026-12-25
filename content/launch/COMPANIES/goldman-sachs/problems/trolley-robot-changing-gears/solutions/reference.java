import java.io.*;
import java.util.*;

public class Main {
    static int fewestMoves(String[] grid, int[] gears) {
        int rows = grid.length, cols = grid[0].length(), k = gears.length;
        boolean[] seen = new boolean[rows * cols * k];
        int[] frontier = new int[rows * cols];
        int size = 0;
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (grid[r].charAt(c) == 'S') frontier[size++] = r * cols + c;
        seen[frontier[0] * k] = true;
        int moves = 0;
        int[] dr = {1, -1, 0, 0};
        int[] dc = {0, 0, 1, -1};
        while (size > 0) {
            int step = gears[moves % k];
            moves++;  // viz: round
            int phase = moves % k;
            int[] found = new int[rows * cols];
            int count = 0;
            for (int i = 0; i < size; i++) {
                for (int d = 0; d < 4; d++) {
                    int r = frontier[i] / cols, c = frontier[i] % cols;
                    boolean ok = true;
                    for (int s = 0; s < step && ok; s++) {
                        r += dr[d];
                        c += dc[d];
                        ok = r >= 0 && r < rows && c >= 0 && c < cols && grid[r].charAt(c) != '#';
                    }
                    if (!ok) continue;
                    if (grid[r].charAt(c) == 'T') return moves;
                    int to = r * cols + c;
                    if (!seen[to * k + phase]) {
                        seen[to * k + phase] = true;
                        found[count++] = to;
                    }
                }
            }
            frontier = found;
            size = count;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt(), k = in.nextInt();
        int[] gears = new int[k];
        for (int i = 0; i < k; i++) gears[i] = in.nextInt();
        String[] grid = new String[rows];
        for (int i = 0; i < rows; i++) grid[i] = in.next();
        System.out.println(fewestMoves(grid, gears));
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
