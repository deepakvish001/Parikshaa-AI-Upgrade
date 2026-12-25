import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = -1000000000000000000L;


    // reports[t] = {a, b, x}. Return the answers in the same order.
    static long[] bestWalks(int r, int c, int[][] honey, int[][] reports) {
        // TODO: your code here
        return new long[reports.length];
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
