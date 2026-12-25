import java.io.*;
import java.util.*;

public class Main {

    // old tunnels u, v, w; offer j owns the next k[j] entries of a and c.
    // Return the q smallest total costs.
    static long[] joinCosts(int n, int q, int[] u, int[] v, int[] w, int[] k, int[] a, int[] c) {
        // TODO: your code here
        return new long[q];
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
