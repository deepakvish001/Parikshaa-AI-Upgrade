import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // Return the sum, over every stretch of consecutive days a[l..r], of
    // (the biggest count in the stretch) - (the smallest count in the stretch), modulo 10^9 + 7.
    // Count, for every day, how many stretches it is the maximum of, and the minimum of,
    // with a stack of indices.
    static long totalSwing(long[] a) {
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
