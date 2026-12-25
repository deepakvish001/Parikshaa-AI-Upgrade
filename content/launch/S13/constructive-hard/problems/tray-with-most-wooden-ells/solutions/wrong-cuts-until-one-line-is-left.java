import java.io.*;
import java.util.*;

public class Main {
    static final int[][][] SHAPES = {
        {{0, 0}, {0, 1}, {0, 2}, {1, 0}}, {{0, 0}, {0, 1}, {0, 2}, {1, 2}},
        {{0, 0}, {0, 1}, {1, 0}, {2, 0}}, {{0, 0}, {0, 1}, {1, 1}, {2, 1}},
        {{0, 0}, {1, -2}, {1, -1}, {1, 0}}, {{0, 0}, {1, 0}, {1, 1}, {1, 2}},
        {{0, 0}, {1, 0}, {2, -1}, {2, 0}}, {{0, 0}, {1, 0}, {2, 0}, {2, 1}}};

    static boolean fits(int[][] cells, int r, int c, int[][] shape) {
        for (int[] s : shape) {
            int x = r + s[0], y = c + s[1];
            if (x >= cells.length || y < 0 || y >= cells[0].length || cells[x][y] != 0) return false;
        }
        return true;
    }

    static void paint(int[][] cells, int r, int c, int[][] shape, int v) {
        for (int[] s : shape) cells[r + s[0]][c + s[1]] = v;
    }

    static boolean go(int[][] cells, int at, int left, int skip) {
        int w = cells[0].length, all = cells.length * w;
        while (at < all && cells[at / w][at % w] != 0) at++;
        if (left == 0 || at == all) return left == 0;
        int r = at / w, c = at % w;
        for (int[][] shape : SHAPES) {
            if (!fits(cells, r, c, shape)) continue;
            paint(cells, r, c, shape, left);
            if (go(cells, at + 1, left - 1, skip)) return true;  // viz: piece
            paint(cells, r, c, shape, 0);
        }
        return skip > 0 && go(cells, at + 1, left, skip - 1);
    }

    // a best filling of a small tray, found by search
    static int[][] solveSmall(int h, int w) {
        int[][] cells = new int[h][w];
        int pieces = h * w / 4 - (h * w % 8 == 4 ? 1 : 0);
        go(cells, 0, pieces, h * w - 4 * pieces);
        return cells;
    }

    static int stamp(int[][] tray, int[][] block, int top, int left, boolean turned, int used) {
        int most = 0;
        for (int x = 0; x < block.length; x++) {
            for (int y = 0; y < block[x].length; y++) {
                int v = block[x][y];
                if (v == 0) continue;
                most = Math.max(most, v);
                if (turned) tray[top + y][left + x] = used + v;
                else tray[top + x][left + y] = used + v;
            }
        }
        return used + most;
    }

    // Return n rows: 0 for an empty square, else the number of its piece.
    static int[][] packTray(int n, int m) {
        int[][] tray = new int[n][m];
        if (n == 1 || m == 1) return tray;
        int[][] two = solveSmall(2, 8), three = solveSmall(3, 8);
        int used = 0, h = n, w = m;
        while (w > 8) {
            w -= 8;
            for (int at = 0; at < h;) {
                int[][] block = (h - at) % 2 == 1 ? three : two;
                used = stamp(tray, block, at, w, false, used);
                at += block.length;
            }
        }
        while (h > 8) {
            h -= 8;
            for (int at = 0; at < w;) {
                int[][] block = (w - at) % 2 == 1 ? three : two;
                used = stamp(tray, block, h, at, true, used);
                at += block.length;
            }
        }
        if (h > 1 && w > 1) stamp(tray, solveSmall(h, w), 0, 0, false, used);
        return tray;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int k = 0;
        StringBuilder out = new StringBuilder();
        for (int[] row : packTray(n, m)) {
            for (int v : row) {
                k = Math.max(k, v);
                out.append(v).append(' ');
            }
            out.setCharAt(out.length() - 1, '\n');
        }
        System.out.println(k);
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
