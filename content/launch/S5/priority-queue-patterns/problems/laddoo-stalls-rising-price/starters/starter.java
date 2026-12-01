import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total price of k laddoos. Stall i sells its first laddoo for a[i] paise,
    // and each next one there costs d[i] more than the one before. The total needs a long.
    // Suggested: a PriorityQueue<long[]> of {current price, stall} with Long.compare.
    static long minCost(long[] a, long[] d, int k) {
        // TODO: your code here
        return 0;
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
