import java.io.*;
import java.util.*;

public class Main {
    // nxt and h are 1-based (index 0 unused); nxt[k] == 0 means kite k is the last one.
    // Return gap[1..n] (gap[0] unused): for kite k, how many links ahead the first strictly higher
    // kite is, or 0 if there is none.
    static int[] higherKiteGaps(int head, int[] nxt, int[] h) {
        // TODO: your code here
        return new int[h.length];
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
