import java.io.*;
import java.util.*;

public class Main {
    // Return {length, start} of the longest balanced stretch of s. start counts from 1;
    // on a tie return the leftmost stretch; if there is no balanced stretch return {0, 0}.
    // Use one pass and a stack of indices.
    static int[] longestBalanced(String s) {
        // TODO: your code here
        return new int[]{0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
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
