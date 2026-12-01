import java.io.*;
import java.util.*;

public class Main {
    // Return the length of the shortest run of markers in a row whose highest and lowest heights
    // differ by at least d, or -1 if no run is steep.
    // Suggested: two pointers, with one int[] deque for the highest and one for the lowest height.
    static int shortestSteep(long[] h, long d) {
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
