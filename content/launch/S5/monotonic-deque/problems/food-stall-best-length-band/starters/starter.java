import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total profit of a stretch of days in a row that is at least L and at most R
    // days long. p[0] is the profit of day 1 and can be negative.
    // Suggested: prefix sums, and an int[] deque (head and tail) that keeps the smallest prefix sum
    // among the allowed starts.
    static long bestStretch(long[] p, int L, int R) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
