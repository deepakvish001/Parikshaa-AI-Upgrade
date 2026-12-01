import java.io.*;
import java.util.*;

public class Main {
    // WRONG: adds the water in an int; a large roof that holds water everywhere passes 2147483647.
    // Water leaves the roof only over the edge. Start from every edge tile and grow inwards, always from
    // the LOWEST wall level reached so far (a min-heap of {level, row, col}). When a new tile is lower than
    // that level, water stands on it up to the level; otherwise the tile itself becomes part of the wall.
    // Returns {total water, number of tiles that hold water}.
    static long[] trappedWater(int[][] h) {
        int rows = h.length, cols = h[0].length;
        boolean[][] seen = new boolean[rows][cols];
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> {
            if (a[0] != b[0]) return Integer.compare(a[0], b[0]);
            if (a[1] != b[1]) return Integer.compare(a[1], b[1]);
            return Integer.compare(a[2], b[2]);
        });
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++)
                if (i == 0 || j == 0 || i == rows - 1 || j == cols - 1) {
                    heap.add(new int[] {h[i][j], i, j});
                    seen[i][j] = true;
                }
        int water = 0;
        long wet = 0;
        int[] di = {-1, 1, 0, 0}, dj = {0, 0, -1, 1};
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int level = top[0], i = top[1], j = top[2];
            for (int d = 0; d < 4; d++) {
                int x = i + di[d], y = j + dj[d];
                if (x < 0 || y < 0 || x >= rows || y >= cols || seen[x][y]) continue;
                seen[x][y] = true;
                if (h[x][y] < level) {
                    water += level - h[x][y];
                    wet++;
                    heap.add(new int[] {level, x, y});
                } else {
                    heap.add(new int[] {h[x][y], x, y});
                }
            }
        }
        return new long[] {water, wet};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int rows = in.nextInt(), cols = in.nextInt();
            int[][] h = new int[rows][cols];
            for (int i = 0; i < rows; i++)
                for (int j = 0; j < cols; j++) h[i][j] = in.nextInt();
            long[] r = trappedWater(h);
            out.append(r[0]).append(' ').append(r[1]).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
