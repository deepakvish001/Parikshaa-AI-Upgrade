import java.io.*;
import java.util.*;

public class Main {
    // Decide the gap before digit i. done: the sum of the finished numbers; last: the number
    // being written, with its sign. Add every full expression whose value is T to found.
    static void build(int i, long done, long last, String s, long T, long[] rest, long[] pow10,
                      StringBuilder expr, List<String> found) {
        // TODO: your code here
    }

    // Return every expression of s with value T, in the order nothing < '+' < '-'.
    static List<String> findExpressions(String s, long T) {
        // TODO: your code here
        return new ArrayList<>();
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
