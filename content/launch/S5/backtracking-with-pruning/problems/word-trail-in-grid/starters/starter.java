import java.io.*;
import java.util.*;

public class Main {
    static final int[] DI = {-1, 1, 0, 0};  // up, down, left, right: side neighbours only
    static final int[] DJ = {0, 0, -1, 1};

    // Can word[k..] be traced starting at cell (i, j)? Cells on the trail so far hold '#'.
    // Mark (i, j) with '#' before you go to a neighbour, and put its letter back afterwards.
    static boolean traceFrom(char[][] grid, String word, int k, int i, int j) {
        // TODO: your code here
        return false;
    }

    // have[x] is how many times letter 'a' + x is in the grid. Try every start cell with traceFrom.
    static boolean hasTrail(char[][] grid, String word, int[] have) {
        // TODO: your code here
        return false;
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
