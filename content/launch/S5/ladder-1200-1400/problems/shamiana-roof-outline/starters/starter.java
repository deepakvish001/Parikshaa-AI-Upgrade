import java.io.*;
import java.util.*;

public class Main {
    // tents[i] = {l, r, h}: a roof over every x with l <= x < r at height h. Return the outline as
    // {x, height} points where the height of the highest roof changes, from left to right, ending
    // with height 0.
    static List<long[]> roofOutline(long[][] tents) {
        // TODO: your code here
        return new ArrayList<>();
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
