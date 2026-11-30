import java.io.*;
import java.util.*;

public class Main {
    // Pick or skip each of a[i..end-1]; store the sum of every subset of this half.
    static void collectSums(long[] a, int i, int end, long sum) {
        // TODO: your code here
    }

    // Return how many subsets of a (the empty one too) have sum exactly k.
    // The answer can be 2^40, so it is long.
    static long countTarget(long[] a, long k) {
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
