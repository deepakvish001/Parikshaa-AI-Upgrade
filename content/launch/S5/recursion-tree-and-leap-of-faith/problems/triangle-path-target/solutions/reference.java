import java.io.*;
import java.util.*;

public class Main {
    static int[][] tri;
    static int lastRow;

    // need is what the numbers from this cell to the bottom must add up to.
    static long ways(int row, int col, int need) {
        int leftOver = need - tri[row][col];
        // Base case: the bottom row. The path ends here, so it counts only if nothing is left over.
        if (row == lastRow) {
            long found = (leftOver == 0) ? 1 : 0;  // viz: leaf
            return found;
        }
        // Leap of faith: each call counts the paths from one lower neighbour that use up leftOver.
        long downLeft = ways(row + 1, col, leftOver);
        long downRight = ways(row + 1, col + 1, leftOver);
        long total = downLeft + downRight;  // viz: combine
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int r = in.nextInt();
            int s = in.nextInt();
            tri = new int[r][];
            for (int i = 0; i < r; i++) {
                tri[i] = new int[i + 1];
                for (int j = 0; j <= i; j++) tri[i][j] = in.nextInt();
            }
            lastRow = r - 1;
            out.append(ways(0, 0, s)).append('\n');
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
