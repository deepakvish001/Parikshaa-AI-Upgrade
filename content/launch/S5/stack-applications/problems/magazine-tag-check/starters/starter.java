import java.io.*;
import java.util.*;

public class Main {
    // tokens are like "<poem>" (an opening tag) or "</poem>" (a closing tag).
    // Return "OK d" with d the deepest nesting, or "BAD i" with i the 1-based position of the
    // first mistake (tokens.length + 1 if some tags are still open at the end).
    static String checkTags(String[] tokens) {
        // TODO: your code here
        return "";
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
