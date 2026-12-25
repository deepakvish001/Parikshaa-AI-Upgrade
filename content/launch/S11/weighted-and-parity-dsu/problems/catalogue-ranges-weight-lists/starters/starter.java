import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // lo[i], hi[i] for coins 1..n (index 0 unused); reports holds {a, b, d}. Return one number per report, -1 if thrown away.
    static long[] weightLists(long[] lo, long[] hi, int[][] reports) {
        // TODO: your code here
        return new long[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
