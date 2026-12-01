import java.io.*;
import java.util.*;

public class Main {
    // h[i]: height of the student at place i of the row (places from 0).
    // Return the pairs {i, j}, numbered from 1, in the order they are formed.
    static int[][] partnerPairs(long[] h) {
        // TODO: your code here
        return new int[0][];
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
