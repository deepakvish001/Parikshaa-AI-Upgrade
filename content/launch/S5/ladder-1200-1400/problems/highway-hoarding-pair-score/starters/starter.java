import java.io.*;
import java.util.*;

public class Main {
    static boolean found;  // set to false when no pair is allowed

    // x: positions (strictly increasing), h: brightness. For i < j with x[j] - x[i] <= k the score
    // is h[i] + h[j] + (x[j] - x[i]). Return the largest score and set found.
    static long bestPair(long[] x, long[] h, long k) {
        // TODO: your code here
        found = false;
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
