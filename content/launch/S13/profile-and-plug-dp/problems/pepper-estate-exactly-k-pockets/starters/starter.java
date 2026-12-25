import java.io.*;
import java.util.*;

public class Main {
    static final long IMPOSSIBLE = -1000000000000000000L;


    // Return the largest profit with exactly k pockets, or IMPOSSIBLE.
    static long bestPurchase(int r, int c, int k, int[][] profit) {
        // TODO: your code here
        return IMPOSSIBLE;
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
