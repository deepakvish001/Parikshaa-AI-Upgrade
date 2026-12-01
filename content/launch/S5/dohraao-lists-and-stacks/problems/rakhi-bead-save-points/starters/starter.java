import java.io.*;
import java.util.*;

public class Main {
    // Colours are 1 to 100000. All the work of all goBack calls together must be O(q).

    // Thread a bead of colour c at the end of the string.
    static void addBead(int c) {
        // TODO: your code here
    }

    // Tie a knot: remember the string as it is now.
    static void savePoint() {
        // TODO: your code here
    }

    // Go back to the newest knot still there and use it up. With no knot, nothing happens.
    static void goBack() {
        // TODO: your code here
    }

    // Return how many different colours are on the string now.
    static int colourCount() {
        // TODO: your code here
        return -1;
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
