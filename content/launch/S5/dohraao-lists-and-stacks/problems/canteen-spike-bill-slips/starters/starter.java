import java.io.*;
import java.util.*;

public class Main {
    // Keep the slips so that every function takes O(1) time: do not add up k slips on each question.
    // Totals can pass 2^31: use long.

    // A new slip of x rupees goes on top of the spike.
    static void pushSlip(long x) {
        // TODO: your code here
    }

    // The top slip is pulled off. On an empty spike nothing happens.
    static void pullSlip() {
        // TODO: your code here
    }

    // Return the total of the top k slips (all of them if fewer than k; 0 for an empty spike).
    static long topTotal(long k) {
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
