import java.io.*;
import java.util.*;

public class Main {
    // Lots 0 .. i - 1 are decided and total is the cost of the ones taken.
    // Return how many ways to decide lots i .. n - 1 give a final total with low <= total <= high
    // (the way that takes nothing at all is counted here; main must handle it).
    // Totals can pass 2^31, so they are long.
    static long countWindow(long[] prices, int i, long total, long low, long high) {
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
