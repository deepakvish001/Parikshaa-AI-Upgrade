import java.io.*;
import java.util.*;

public class Main {
    static int best = -1;

    // The path so far has length cells and ends at the cell p; its cells are marked used.
    // Try every way to go on to E, keep the longest in best, and stop early when even all the
    // free cells reachable from p cannot beat best.
    static void walk(int p, int length) {
        // TODO: your code here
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
