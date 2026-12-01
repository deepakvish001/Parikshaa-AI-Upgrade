import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th smallest value of a (k counts from 0). Expected O(n); a may be reordered.
    static long kthSmallest(long[] a, int k) {
        // TODO: your code here
        return 0;
    }

    // a: the coordinates of the houses on one axis.
    // Return {cost, ways}: the least total distance to one tank coordinate on this axis,
    // and how many whole-number coordinates give that least total.
    static long[] bestOnLine(long[] a) {
        // TODO: your code here
        return new long[] {0, 0};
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
