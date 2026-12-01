import java.io.*;
import java.util.*;

public class Main {
    static int[][] grid = new int[6][6];  // 0 for an empty cell, else the digit 1..6
    static int[] rowUsed = new int[6], colUsed = new int[6], boxUsed = new int[6];  // bit d set when d is used

    // Boxes are 2 rows by 3 columns: 3 bands of rows (r / 2) and 2 stacks of columns (c / 3).
    static int boxOf(int r, int c) { return (r / 2) * 2 + c / 3; }

    // Write digit d into (r, c) and set its three marks, or erase it and clear them.
    static void put(int r, int c, int d, boolean on) {
        int bit = 1 << d;
        grid[r][c] = on ? d : 0;
        rowUsed[r] ^= bit;
        colUsed[c] ^= bit;
        boxUsed[boxOf(r, c)] ^= bit;
    }

    // left empty cells remain. Fill them all so that every row, column and box has 1..6 once.
    // Return true when the grid is complete (it is then left filled in).
    static boolean fillGrid(int left) {
        if (left == 0) return true;  // viz: done
        // Fewest choices first: find the empty cell with the fewest allowed digits.
        int bestR = -1, bestC = -1, bestCount = 7;
        for (int r = 0; r < 6; r++)
            for (int c = 0; c < 6; c++)
                if (grid[r][c] == 0) {
                    int used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
                    int count = 6 - Integer.bitCount(used >> 1);
                    if (count < bestCount) { bestR = r; bestC = c; bestCount = count; }
                }
        int r = bestR, c = bestC;
        int options = bestCount;  // viz: pick
        if (options == 0) return false;  // some empty cell has no digit left: this branch is dead
        int used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
        for (int d = 1; d <= 6; d++) {
            if ((used >> d & 1) == 1) continue;
            put(r, c, d, true);  // viz: place
            if (fillGrid(left - 1)) return true;
            put(r, c, d, false);
        }
        return false;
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
