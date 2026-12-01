import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th smallest combo price a[i] + b[j] (k = 1 is the cheapest), counting all
    // n * m combos, equal prices included. The menus a and b are not sorted. Prices need a long.
    // Suggested: sort both, then a PriorityQueue<long[]> of {price, i, j} with one entry per main dish.
    static long kthCheapest(long[] a, long[] b, long k) {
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
