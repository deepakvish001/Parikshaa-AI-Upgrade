import java.io.*;
import java.util.*;

public class Main {
    static final int P = 1000000007;

    // Return {cost, plans}, or {-1, 0} when no round exists.
    static long[] watchmanRound(int r, int c, String[] field, long[][] across, long[][] down) {
        // TODO: your code here
        return new long[] {-1, 0};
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
