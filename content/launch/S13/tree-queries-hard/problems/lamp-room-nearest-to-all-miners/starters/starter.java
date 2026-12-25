import java.io.*;
import java.util.*;

public class Main {

    // p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x}, {2, v, x} or {3}.
    // Return the answers of the lines of kind 3, in order.
    static int[] lampRoom(int n, int[] p, int[][] ops) {
        // TODO: your code here
        return new int[0];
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
