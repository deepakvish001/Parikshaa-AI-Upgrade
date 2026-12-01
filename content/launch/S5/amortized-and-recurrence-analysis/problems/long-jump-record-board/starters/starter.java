import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: the board as a stack on an array of size n, board[0..top-1].
    static int[] board;
    static int top = 0;

    // Remove every entry on top that is not longer than h, write h on top,
    // and return how many entries were removed.
    static int addJump(int h) {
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
