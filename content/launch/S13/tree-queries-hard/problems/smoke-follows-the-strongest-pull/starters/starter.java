import java.io.*;
import java.util.*;

public class Main {

    // p[i] is the cave from which cave i was dug, a[i] its pull at the start. ops[i] is {1, u, v, x}, {2, v, x} or {3, v}.
    // Return the answers in order.
    static int[] smokeStops(int n, int[] p, int[] a, int[][] ops) {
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
