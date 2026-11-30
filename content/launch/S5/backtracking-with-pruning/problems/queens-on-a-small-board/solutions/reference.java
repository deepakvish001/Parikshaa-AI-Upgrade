import java.io.*;
import java.util.*;

public class Main {
    static int placeQueens(int r, int n, int[] colOf, boolean[] colUsed, boolean[] d1, boolean[] d2, int[] first) {
        // Base case: a queen stands in every row, and each one was checked when it was placed.
        if (r == n) {
            // Columns are tried from left to right, so the first board found is the first in dictionary order.
            if (first[0] < 0) System.arraycopy(colOf, 0, first, 0, n);
            return 1;  // viz: leaf
        }
        int ways = 0;
        for (int c = 0; c < n; c++) {
            // Check at once: the column, the r + c diagonal, and the r - c diagonal (shifted by n - 1 to be >= 0).
            if (colUsed[c] || d1[r + c] || d2[r - c + n - 1]) continue;
            colOf[r] = c;
            colUsed[c] = d1[r + c] = d2[r - c + n - 1] = true;  // viz: place
            ways += placeQueens(r + 1, n, colOf, colUsed, d1, d2, first);
            // Backtrack: lift the queen, free its column and both diagonals.
            colUsed[c] = d1[r + c] = d2[r - c + n - 1] = false;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = in.nextInt();
            int[] first = new int[n];
            first[0] = -1;  // -1 means: no board found yet
            int count = placeQueens(0, n, new int[n], new boolean[n], new boolean[2 * n - 1], new boolean[2 * n - 1], first);
            out.append(count).append('\n');  // viz: answer
            if (first[0] < 0) {
                out.append("none\n");
            } else {
                for (int r = 0; r < n; r++) out.append(first[r] + 1).append(r + 1 < n ? ' ' : '\n');
            }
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
