import java.io.*;
import java.util.*;

public class Main {
    static int n, full;
    static int[] freeMask;  // bit c of freeMask[r] is set when cell (r, c) is '.'

    // Rows 0 .. row - 1 already hold a queen each. Bit c of cols / diag1 / diag2 is set when
    // column c of this row is attacked. Return how many ways rows row .. n - 1 can be finished.
    // Blocked cells do not stop attacks.
    static long countPlacements(int row, int cols, int diag1, int diag2) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
