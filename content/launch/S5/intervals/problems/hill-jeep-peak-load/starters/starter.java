import java.io.*;
import java.util.*;

public class Main {
    // Group k: c[k] passengers ride from stop a[k] to stop b[k]. Stops are 0..L.
    // Return {largest load on one stretch, first stretch s (stop s to s + 1) with it,
    // number of stretches with it}. Loads can pass 2^31.
    static long[] peakLoad(int[] c, int[] a, int[] b, int L) {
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
