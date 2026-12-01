import java.io.*;
import java.util.*;

public class Main {
    // Halwai i arrives on day arrive[i] and charges fee[i]. Hire exactly k of them.
    // The cost is rent * (the latest arrival day among the hired) + (the sum of their fees).
    // Return the smallest cost.
    static long leastCost(long[] arrive, long[] fee, int k, long rent) {
        // TODO: your code here
        return -1;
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
