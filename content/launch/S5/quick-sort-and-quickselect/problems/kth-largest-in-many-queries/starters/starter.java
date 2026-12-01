import java.io.*;
import java.util.*;

public class Main {
    static Random rng = new Random();

    // Return the item that would sit at index idx (0-based) if b were sorted.
    static int quickselect(int[] b, int idx) {
        // TODO: your code here
        return 0;
    }

    // Return the k-th largest of a[l..r] (1-based, inclusive).
    static int kthLargest(int[] a, int l, int r, int k) {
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
