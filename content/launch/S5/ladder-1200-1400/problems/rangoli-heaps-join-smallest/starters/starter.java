import java.io.*;
import java.util.*;

public class Main {
    // w: the weights of the heaps in a row. Every round join the two NEIGHBOUR heaps with the
    // smallest total (the leftmost such pair on ties); the round costs that total.
    // Return the total cost until one heap is left (0 if there is only one heap).
    static long joinCost(long[] w) {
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
