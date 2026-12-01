import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total joy of a walk: visit at least one stall, any two stalls visited one
    // after the other are at most k apart, and the walk costs c for every stall of distance from
    // the first visited stall to the last one.
    static long bestWalk(int[] a, int k, long c) {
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
