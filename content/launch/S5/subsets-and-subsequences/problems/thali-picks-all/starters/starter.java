import java.io.*;
import java.util.*;

public class Main {
    // Dishes 0 .. i - 1 are decided and cur holds the taken ones; total is their cost.
    // Skip dish i first, then take it. At i == n, add one line "count p1 p2 ..." to lines.
    // Return how many thalis of this call have a total of at most budget.
    static int listThalis(int[] prices, int i, ArrayList<Integer> cur, int total, int budget, StringBuilder lines) {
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
