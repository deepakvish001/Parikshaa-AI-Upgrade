import java.io.*;
import java.util.*;

public class Main {
    static long[] tmp;  // one shared buffer for every merge

    // Sort p[lo..hi] (merge sort) and return the number of pairs i < j inside it with L <= p[j] - p[i] <= R.
    // Prefix sums reach 2 * 10^14 and the count passes 2^31, so use long.
    static long sortCount(long[] p, int lo, int hi, long L, long R) {
        // TODO: your code here
        return 0;
    }

    // Return how many stretches of days have a total profit between L and R (both included).
    static long countRangeSums(long[] a, long L, long R) {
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
