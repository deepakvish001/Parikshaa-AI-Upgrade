import java.io.*;
import java.util.*;

public class Main {
    // A glass made at minute g is hot at minute t when t - g <= h. Minutes never go down.
    // All the work of all serveCustomer calls together must be O(n).

    // A glass of chai is ready at minute t.
    static void glassReady(long t) {
        // TODO: your code here
    }

    // A customer comes at minute t. Return the minute the oldest hot glass was made
    // (that glass is sold), or -1 if no glass is hot.
    static long serveCustomer(long t) {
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
