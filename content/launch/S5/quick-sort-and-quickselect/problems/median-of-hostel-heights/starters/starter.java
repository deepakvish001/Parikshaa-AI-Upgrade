import java.io.*;
import java.util.*;

public class Main {
    // Return the lower median of a: the height at 0-based index (n - 1) / 2 after sorting.
    // Use quickselect with a random pivot. a may be reordered.
    static int lowerMedian(int[] a) {
        // TODO: your code here
        return 0;
    }

    // Return how many heights h in a have Math.abs(h - m) <= d.
    static int countWithin(int[] a, int m, int d) {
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
