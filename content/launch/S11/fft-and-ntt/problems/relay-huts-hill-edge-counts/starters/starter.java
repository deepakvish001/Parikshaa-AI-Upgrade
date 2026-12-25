import java.io.*;
import java.util.*;

public class Main {

    // The counts v(r, 1..C) of a grid with r rows, where C = top.length.
    static int[] farRow(int r, int p, int q, int[] top, int[] left) {
        return new int[top.length];
    }

    // Return the last row and the last column.
    static int[][] relayEdges(int p, int q, int[] top, int[] left) {
        // TODO: your code here
        return new int[][] {{}, {}};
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
