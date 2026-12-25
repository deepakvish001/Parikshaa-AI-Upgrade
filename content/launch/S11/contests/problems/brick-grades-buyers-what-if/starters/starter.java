import java.io.*;
import java.util.*;

public class Main {
    // Buyer i is (mask[i], need[i]), question j is (g[j], v[j]). Return the answers.
    static long[] whatIf(int k, long[] stock, int[] mask, long[] need, int[] g, long[] v) {
        // TODO: your code here
        return new long[g.length];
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
