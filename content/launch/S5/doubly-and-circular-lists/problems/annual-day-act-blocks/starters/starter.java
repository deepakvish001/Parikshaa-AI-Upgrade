import java.io.*;
import java.util.*;

public class Main {
    // Keep the running order as a doubly linked list: real nodes, or arrays prv[k] and nxt[k]
    // for act k, with sentinels (for example node 0 before the first act and node n + 1 after the last).
    static int[] prv, nxt;

    // Move the acts a..b (a block in the current order) to right after act c (c = 0: the front).
    static void moveBlock(int a, int b, int c) {
        // TODO: your code here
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
