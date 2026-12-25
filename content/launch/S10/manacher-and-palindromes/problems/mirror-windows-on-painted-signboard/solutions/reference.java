import java.io.*;
import java.util.*;

public class Main {
    // Return the number of windows whose rows all read the same both ways.
    static long mirrorWindows(String[] board) {
        int h = board.length, w = board[0].length();
        int size = 2 * w + 1;
        int[][] radii = new int[h][size];
        char[] t = new char[size];
        for (int i = 0; i < h; i++) {
            Arrays.fill(t, '#');
            for (int j = 0; j < w; j++) t[2 * j + 1] = board[i].charAt(j);
            int[] d = radii[i];
            int center = 0, right = 0;
            for (int c = 0; c < size; c++) {
                int r = c < right ? Math.min(right - c, d[2 * center - c]) : 0;
                while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
                d[c] = r;
                if (c + r > right) { center = c; right = c + r; }
            }
        }
        long total = 0;
        int[] values = new int[h];
        int[] many = new int[h];
        for (int c = 1; c < size - 1; c++) {
            int top = 0;
            long ending = 0;
            for (int i = 0; i < h; i++) {
                int value = (radii[i][c] + 1) / 2, rows = 1;
                while (top > 0 && values[top - 1] >= value) {
                    top--;
                    ending -= (long) values[top] * many[top];
                    rows += many[top];
                }
                values[top] = value;
                many[top] = rows;
                top++;
                ending += (long) value * rows;
                total += ending;  // viz: add
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int h = in.nextInt();
        int w = in.nextInt();
        String[] board = new String[h];
        for (int i = 0; i < h; i++) board[i] = in.next();
        System.out.println(mirrorWindows(board));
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
