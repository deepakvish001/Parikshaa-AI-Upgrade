import java.io.*;
import java.util.*;

public class Main {
    // Reverse the chain that starts at start (it ends at 0) and return its new first coach.
    static int reverseChain(int[] nxt, int start) {
        // TODO: your code here
        return 0;
    }

    // Return true if the colour codes read the same from the engine and from the guard van.
    // Use O(1) extra memory, and leave nxt exactly as it was.
    static boolean isMirror(int[] val, int[] nxt, int head) {
        // TODO: your code here
        return false;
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
