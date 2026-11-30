import java.io.*;
import java.util.*;

public class Main {
    // cur[0 .. size - 1] holds the players picked so far, in increasing order; the next pick is start or later.
    // When size == k, add one line to lines. Stop a pick early if too few players are left.
    // Return how many teams this call lists.
    static int pickTeams(int n, int k, int start, int[] cur, int size, StringBuilder lines) {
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
