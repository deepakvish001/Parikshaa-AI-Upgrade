import java.io.*;
import java.util.*;

public class Main {
    static int[] shelf, pos, moves;
    static int gap, total;

    static void take(int place) {
        // TODO: your helper for one move
    }

    // shelf[i] is the box in place i (1-based, 0 = empty). Fill moves and total.
    static void tidyShelf(int n) {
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
