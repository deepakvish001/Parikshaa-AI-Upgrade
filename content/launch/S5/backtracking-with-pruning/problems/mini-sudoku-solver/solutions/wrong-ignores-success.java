import java.io.*;
import java.util.*;

public class Main {
    static int[][] grid = new int[6][6];
    static int[] rowUsed = new int[6], colUsed = new int[6], boxUsed = new int[6];

    static int boxOf(int r, int c) { return (r / 2) * 2 + c / 3; }

    static void put(int r, int c, int d, boolean on) {
        int bit = 1 << d;
        grid[r][c] = on ? d : 0;
        rowUsed[r] ^= bit;
        colUsed[c] ^= bit;
        boxUsed[boxOf(r, c)] ^= bit;
    }

    static boolean fillGrid(int left) {
        if (left == 0) return true;
        int bestR = -1, bestC = -1, bestCount = 7;
        for (int r = 0; r < 6; r++)
            for (int c = 0; c < 6; c++)
                if (grid[r][c] == 0) {
                    int used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
                    int count = 6 - Integer.bitCount(used >> 1);
                    if (count < bestCount) { bestR = r; bestC = c; bestCount = count; }
                }
        if (bestCount == 0) return false;
        int r = bestR, c = bestC;
        int used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
        boolean solved = false;
        for (int d = 1; d <= 6; d++) {
            if ((used >> d & 1) == 1) continue;
            put(r, c, d, true);
            // Bug: the answer of the deeper call is stored but the loop does not stop, so the
            // digit is erased again and the finished grid is undone on the way back up.
            if (fillGrid(left - 1)) solved = true;
            put(r, c, d, false);
        }
        return solved;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            Arrays.fill(rowUsed, 0);
            Arrays.fill(colUsed, 0);
            Arrays.fill(boxUsed, 0);
            int left = 0;
            for (int r = 0; r < 6; r++) {
                String line = in.next();
                for (int c = 0; c < 6; c++) {
                    grid[r][c] = 0;
                    if (line.charAt(c) == '.') left++;
                    else put(r, c, line.charAt(c) - '0', true);
                }
            }
            fillGrid(left);
            for (int r = 0; r < 6; r++) {
                for (int c = 0; c < 6; c++) out.append(grid[r][c]);
                out.append('\n');
            }
        }
        System.out.print(out);
    }
}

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
