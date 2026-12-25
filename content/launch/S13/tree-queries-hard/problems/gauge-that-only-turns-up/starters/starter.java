import java.io.*;
import java.util.*;

public class Main {

    // p[i] is the cave from which cave i was dug, a[i] the gas level of cave i. ops[i] is {1, v, y} or {2, u, v, h}.
    // Return the answers of the lines of kind 2, in order.
    static int[] gaugeTurns(int n, int[] p, int[] a, int[][] ops) {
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
