import java.io.*;
import java.util.*;

public class Main {
    // Sort a[lo..hi] (both ends included) with merge sort, using tmp as the buffer,
    // and return how many pairs i < j inside it have a[i] > a[j]. The answer can pass 2^31 - 1.
    static long countInversions(int[] a, int[] tmp, int lo, int hi) {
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
