import java.io.*;
import java.util.*;

public class Main {

    // lines[i] holds the stops 0..n-1 of line i in riding order, w[i] the cost of its sections. Return the q counts.
    static long[] countCheapPairs(int n, int[] w, int[][] lines, long[] budgets) {
        // TODO: your code here
        return new long[budgets.length];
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
