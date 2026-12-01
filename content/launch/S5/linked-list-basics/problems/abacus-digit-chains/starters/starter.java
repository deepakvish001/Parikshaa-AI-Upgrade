import java.io.*;
import java.util.*;

public class Main {
    // Keep the digits as linked lists: real nodes, or an array pool (val[k], nxt[k], -1 = none).
    static int[] val = new int[1 << 19], nxt = new int[1 << 19];

    // a and b are the heads of two digit lists, units digit first.
    // Return the head of a new list with the digits of a + b, units digit first.
    static int addLists(int a, int b) {
        // TODO: your code here
        return -1;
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
