import java.io.*;
import java.util.*;

public class Main {
    static int n, full;

    // Bug: the board is read but never used, so blocked cells are treated as free.
    static long countPlacements(int row, int cols, int diag1, int diag2) {
        if (row == n) return 1;
        long total = 0;
        int avail = full & ~(cols | diag1 | diag2);
        while (avail != 0) {
            int bit = avail & -avail;
            avail ^= bit;
            total += countPlacements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        full = (1 << n) - 1;
        for (int r = 0; r < n; r++) in.next();
        System.out.println(countPlacements(0, 0, 0, 0));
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
