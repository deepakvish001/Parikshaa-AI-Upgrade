import java.io.*;
import java.util.*;

public class Main {
    // grid is a list of strings; p holds the four cells as row, col from 0. Return the fewest steps or -1.
    static int fewestSteps(String[] grid, int rope, int[] p) {
        int rows = grid.length, cols = grid[0].length();
        int wide = cols + 2, cells = (rows + 2) * wide;
        boolean[] open = new boolean[cells];
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++) open[(r + 1) * wide + c + 1] = grid[r].charAt(c) == '.';
        int[] at = new int[4];
        for (int i = 0; i < 4; i++) at[i] = (p[2 * i] + 1) * wide + p[2 * i + 1] + 1;
        int start = at[0] * cells + at[1];
        int goal = at[2] * cells + at[3];
        boolean[] seen = new boolean[cells * cells];
        seen[start] = true;
        int[] queue = new int[cells * 61 + 5];
        queue[0] = start;
        int head = 0, tail = 1, steps = 0;
        int[] moves = {1, -1, wide, -wide};
        while (head < tail) {
            if (seen[goal]) return steps;
            int end = tail;
            while (head < end) {
                int state = queue[head++];
                int a = state / cells, b = state % cells;
                for (int d : moves)
                    for (int who = 0; who < 2; who++) {
                        int u = who == 0 ? a + d : a, v = who == 0 ? b : b + d;
                        if (!open[u] || !open[v] || u == v) continue;
                        if (Math.abs(u / wide - v / wide) + Math.abs(u % wide - v % wide) > rope) continue;
                        int key = u * cells + v;
                        if (!seen[key]) {
                            seen[key] = true;
                            queue[tail++] = key;
                        }
                    }
            }
            steps++;  // viz: layer
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt(), rope = in.nextInt();
        int[] p = new int[8];
        for (int i = 0; i < 8; i++) p[i] = in.nextInt() - 1;
        String[] grid = new String[rows];
        for (int i = 0; i < rows; i++) grid[i] = in.next();
        System.out.println(fewestSteps(grid, rope, p));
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
