import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the coach behind coach i (0 = none). Couple the new coach c right behind coach x,
    // or right behind the engine when x == 0. Return the coach that is now first.
    static int insertAfter(int[] nxt, int head, int x, int c) {
        // TODO: your code here
        return head;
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
