import java.io.*;
import java.util.*;

public class Main {
    // Rows 0 .. r - 1 already have a queen: colOf[i] is its column, and colUsed, d1 (index r + c) and
    // d2 (index r - c + n - 1) mark the columns and diagonals they attack.
    // Try every safe column c in row r, from left to right. When every row has a queen, copy colOf into
    // first if no board was found yet (first[0] < 0).
    // Return how many boards this call finds.
    static int placeQueens(int r, int n, int[] colOf, boolean[] colUsed, boolean[] d1, boolean[] d2, int[] first) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
