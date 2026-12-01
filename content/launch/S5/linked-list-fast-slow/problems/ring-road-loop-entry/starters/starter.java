import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the stop after stop i (0 = the route ends). Return the first stop on the loop, or -1.
    static int loopEntry(int[] nxt, int s) {
        // TODO: your code here
        return -1;
    }

    // Return the stop on the loop whose arrow points back to entry.
    static int loopCloser(int[] nxt, int entry) {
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
