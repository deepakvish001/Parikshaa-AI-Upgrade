import java.io.*;
import java.util.*;

public class Main {
    // Suggested state: crate A (inp) and crate B (out) on arrays of size q, and the count of moves.
    static int[] inp, out;
    static int inTop = 0, outTop = 0;
    static long moves = 0;

    // A new dabba with number x goes on top of crate A.
    static void pushDabba(int x) {
        // TODO: your code here
    }

    // Remove the oldest dabba and return its number, or -1 if there is no dabba.
    // Count every dabba moved from crate A to crate B.
    static int popDabba() {
        // TODO: your code here
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
