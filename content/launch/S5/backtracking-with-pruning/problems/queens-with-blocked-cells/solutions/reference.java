import java.io.*;
import java.util.*;

public class Main {
    static int n, full;
    static int[] freeMask;  // bit c of freeMask[r] is set when cell (r, c) is '.'

    // Rows 0 .. row - 1 already hold a queen each. Bit c of cols is set when column c is taken;
    // bit c of diag1 / diag2 is set when an earlier queen attacks (row, c) along a diagonal.
    // Return how many ways rows row .. n - 1 can be finished.
    static long countPlacements(int row, int cols, int diag1, int diag2) {
        if (row == n) return 1;  // viz: base
        long total = 0;
        // Open columns: the cell is free and no earlier queen attacks it.
        // Blocked cells do not stop attacks, so the masks ignore them.
        int avail = freeMask[row] & ~(cols | diag1 | diag2);
        while (avail != 0) {
            int bit = avail & -avail;  // the lowest open column
            avail ^= bit;
            int col = Integer.numberOfTrailingZeros(bit);  // viz: place
            // Choose (row, col) and explore the next row; the old masks stay as they were.
            // diag1 moves one column right per row, diag2 one column left.
            total += countPlacements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        full = (1 << n) - 1;
        freeMask = new int[n];
        for (int r = 0; r < n; r++) {
            String line = in.next();
            for (int c = 0; c < n; c++)
                if (line.charAt(c) == '.') freeMask[r] |= 1 << c;
        }
        System.out.println(countPlacements(0, 0, 0, 0));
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
