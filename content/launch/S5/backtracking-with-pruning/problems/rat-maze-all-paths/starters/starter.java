import java.io.*;
import java.util.*;

public class Main {
    // The four moves in dictionary order of their letters: D < L < R < U.
    static final int[] DR = {1, 0, 0, -1};
    static final int[] DC = {0, -1, 1, 0};
    static final char[] LETTER = {'D', 'L', 'R', 'U'};

    // Golu stands on (r, c); path holds the letters of the moves so far and every cell on the
    // way is marked visited. Append every way to reach the corner (n - 1, n - 1) to out.
    static void findPaths(int r, int c, StringBuilder path, StringBuilder out) {
        // TODO: your code here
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
