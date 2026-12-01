import java.io.*;
import java.util.*;

public class Main {
    // Return n values: entry s is the brightest diya among s, s + 1, ..., s + k - 1, going round the circle
    // (after the last diya comes diya 0 again).
    // Suggested: walk the circle twice with a virtual index i, and keep an int[] deque of virtual indices.
    static int[] arcMax(int[] b, int k) {
        // TODO: your code here
        return new int[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
