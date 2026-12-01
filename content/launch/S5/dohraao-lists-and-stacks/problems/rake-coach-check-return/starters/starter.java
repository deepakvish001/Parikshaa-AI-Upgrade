import java.io.*;
import java.util.*;

public class Main {
    // Coaches are 1 to n, coach 1 next to the engine at the start. Every function must be O(1).

    // Coach x leaves the rake for the pit line. It is in the rake now.
    static void detachCoach(int x) {
        // TODO: your code here
    }

    // The coach that went to the pit line last (and is still out) comes back to its old place.
    // Return its number, or 0 if no coach is out (then nothing happens).
    static int putBack() {
        // TODO: your code here
        return 0;
    }

    // Return {coach in front of x, coach behind x}, with 0 for "none". x is in the rake.
    static int[] neighbours(int x) {
        // TODO: your code here
        return new int[] {-1, -1};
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
