import java.io.*;
import java.util.*;

public class Main {
    // A run of houses l..r costs (tallest house in the run) * (number of houses in the run).
    // Return {length, start}: the longest run that costs at most budget, and its 1-based start
    // (the leftmost such run on ties), or {0, 0} if even a single house costs too much.
    static int[] longestRun(long[] h, long budget) {
        // TODO: your code here
        return new int[] {0, 0};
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
