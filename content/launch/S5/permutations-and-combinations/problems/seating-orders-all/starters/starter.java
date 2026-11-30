import java.io.*;
import java.util.*;

public class Main {
    // cur[0 .. depth - 1] holds the guests (their input positions) already seated; used[g] is true for them.
    // Try every free guest on chair depth, in input order. When depth == n, add one line to lines.
    // Return how many orders this call lists.
    static int seatAll(String[] names, boolean[] used, int[] cur, int depth, StringBuilder lines) {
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
