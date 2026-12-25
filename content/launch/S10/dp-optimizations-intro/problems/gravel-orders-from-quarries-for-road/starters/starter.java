import java.io.*;
import java.util.*;

public class Main {
    // Quarry i sells nothing, or lo[i]..hi[i] tonnes for fee[i] + rate[i] * x. Return the cost of at least W tonnes, or -1.
    static long cheapestGravel(int n, int W, int[] lo, int[] hi, int[] fee, int[] rate) {
        // TODO: your code here
        return 0;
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
