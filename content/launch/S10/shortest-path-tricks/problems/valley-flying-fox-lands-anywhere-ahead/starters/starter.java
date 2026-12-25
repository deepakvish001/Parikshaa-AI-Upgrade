import java.io.*;
import java.util.*;

public class Main {
    static int findOpen(int[] skip, int x) {
        // TODO: your code here, if you need this helper
        return x;
    }

    // walk, cost, low, high are 1-indexed. Return the times of stations 1..n.
    static long[] arrivalTimes(int n, int[] walk, int[] cost, int[] low, int[] high) {
        // TODO: your code here
        return new long[n];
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
