import java.io.*;
import java.util.*;

public class Main {
    // Put a box of weight w on top of the pile.
    static void addBox(int w) {
        // TODO: your code here
    }

    // Remove the top box and return its weight, or -1 if the pile is empty.
    static int sellBox() {
        // TODO: your code here
        return -1;
    }

    // Return {lightest weight, how many boxes have it}, or null if the pile is empty. Must be O(1).
    static int[] lightest() {
        // TODO: your code here
        return null;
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
