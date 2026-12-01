import java.io.*;
import java.util.*;

public class Main {
    static int[][] masks;  // masks[i]: the good student patterns of row i (bit j = seat j)
    static int[] rest;     // rest[i]: the most students rows i..r-1 can hold, each row on its own

    // Count the ways to seat left more students in rows i, i+1, ..., when row i-1 uses pattern prev.
    static long countRows(int i, int prev, int left) {
        // TODO: your code here
        return 0;
    }

    // Build masks and rest for this hall, then return countRows(0, 0, m).
    static long countSeatings(String[] hall, int m) {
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
