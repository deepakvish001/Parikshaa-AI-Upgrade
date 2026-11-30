import java.io.*;
import java.util.*;

public class Main {
    // Letters 0 .. i - 1 of s are decided and cur holds the taken ones, in order.
    // Skip s.charAt(i), then take it. At i == s.length(), add cur.toString() to the set found
    // (but not the empty word).
    static void collectSubsequences(String s, int i, StringBuilder cur, TreeSet<String> found) {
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
