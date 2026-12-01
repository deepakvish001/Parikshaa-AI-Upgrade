import java.io.*;
import java.util.*;

public class Main {
    static int[][] grid = new int[6][6];  // 0 for an empty cell, else the digit 1..6
    static int[] rowUsed = new int[6], colUsed = new int[6], boxUsed = new int[6];  // bit d set when d is used

    // Boxes are 2 rows by 3 columns.
    static int boxOf(int r, int c) {
        // TODO: your code here
        return 0;
    }

    // left empty cells remain. Fill them all so that every row, column and box has 1..6 once.
    // Return true when the grid is complete (it is then left filled in).
    static boolean fillGrid(int left) {
        // TODO: your code here
        return false;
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
