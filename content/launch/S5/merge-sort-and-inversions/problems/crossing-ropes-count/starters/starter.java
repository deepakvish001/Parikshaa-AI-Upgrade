import java.io.*;
import java.util.*;

public class Main {
    static int[] tmp;  // one shared buffer for every merge

    // Sort a[lo..hi] (merge sort) and return the inversions inside it. The count can pass 2^31: long.
    static long sortCount(int[] a, int lo, int hi) {
        // TODO: your code here
        return 0;
    }

    // Return the number of crossing pairs of ropes: pairs i < j with p[i] > p[j].
    static long countCrossings(int[] p) {
        // TODO: your code here
        return 0;
    }

    // Return the change in the crossing count when the right ends of ropes x and y (0-based) are swapped.
    // Look only at the pair (x, y) and the ropes between x and y.
    static long swapDelta(int[] p, int x, int y) {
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
