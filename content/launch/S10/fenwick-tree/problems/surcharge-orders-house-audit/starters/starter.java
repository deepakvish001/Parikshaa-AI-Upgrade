import java.io.*;
import java.util.*;

public class Main {
    // orders[t] is {l, r, x}; asks[k] is {i, a, b}. Return one answer per ask.
    static long[] houseCharges(int n, int[][] orders, int[][] asks) {
        // TODO: your code here
        return new long[asks.length];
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
