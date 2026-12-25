import java.io.*;
import java.util.*;

public class Main {

    // p[i] is the cave from which cave i was dug. ops[i] is {1, v, r} or {2, u, v}, at minute i + 1.
    // Return the answers in order.
    static long[] hottestOnRoute(int n, int[] p, int[][] ops) {
        // TODO: your code here
        return new long[0];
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
