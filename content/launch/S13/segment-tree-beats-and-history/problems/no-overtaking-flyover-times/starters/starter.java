import java.io.*;
import java.util.*;

public class Main {

    // gaps: n digits. Each event is {1, l, r, 0}, {2, l, r, v} or {3, l, r, 0}. Return the answers.
    static long[] exitTimes(String gaps, int[][] events) {
        // TODO: your code here
        return new long[0];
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
