import java.io.*;
import java.util.*;

public class Main {
    // shops[j] is the sorted list of prices of shop j (every shop has at least one price).
    // Return {lo, hi, count}: the narrowest band [lo, hi] that holds a price from every shop
    // (the smallest lo on ties), and how many different lo give that same narrowest width.
    static long[] narrowestBand(long[][] shops) {
        // TODO: your code here
        return new long[] {0, 0, 0};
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
