import java.io.*;
import java.util.*;

public class Main {
    // val[i] and nxt[i] are the value and the next node of node i; node 0 is null.
    static int[] val, nxt;
    static int used, head, tail;

    // Add a node with value v at the end of the list, keeping head and tail correct.
    static void pushBack(int v) {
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
