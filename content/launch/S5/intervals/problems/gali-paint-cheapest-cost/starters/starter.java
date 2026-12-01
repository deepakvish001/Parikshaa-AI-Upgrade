import java.io.*;
import java.util.*;

public class Main {
    // offers[i] = {l, r, c}: this painter can paint any metre of [l, r) for c rupees per metre.
    // Return the cheapest cost to paint every metre of [0, length), or -1 if some metre has no offer.
    // The cost can pass 2^31, so it is a long.
    static long cheapestPaint(int length, int[][] offers) {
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
