import java.io.*;
import java.util.*;

public class Main {
    // coins is sorted. cur holds the coins given so far (non-decreasing); left is what is still to pay.
    // The next coin is coins[start] or a later one, and the same coin may be used again.
    // When left == 0, add one line to lines. Return how many combinations this call lists.
    static int findCombos(int[] coins, int start, int left, ArrayList<Integer> cur, StringBuilder lines) {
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
