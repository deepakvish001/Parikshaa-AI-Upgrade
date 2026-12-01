import java.io.*;
import java.util.*;

public class Main {
    static Random rng = new Random();

    // Return the smallest house position p with 2 * (weight of houses at positions <= p) >= W.
    static long weightedMedian(long[] xs, long[] ws) {
        // TODO: your code here
        return 0;
    }

    // Return the sum of w * |x - p| over all houses. It can reach 2 * 10^18: long.
    static long totalWalk(long[] xs, long[] ws, long p) {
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
