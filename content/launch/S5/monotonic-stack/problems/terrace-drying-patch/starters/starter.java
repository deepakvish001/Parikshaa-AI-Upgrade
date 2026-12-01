import java.io.*;
import java.util.*;

public class Main {
    // grid has n strings of length m; '.' is a free tile, '#' is blocked.
    // Return the area of the largest rectangle made only of free tiles (0 if there is none).
    // Build column heights row by row, and solve each row as a histogram with a stack.
    static long largestFreeRectangle(String[] grid) {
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
