import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;


    // a, b: wishes of rows and columns. rows[i], cols[i]: 1-based holder i. Return k counts.
    static long[] waysAfterEach(int[] a, int[] b, int[] rows, int[] cols) {
        // TODO: your code here
        return new long[rows.length];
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
