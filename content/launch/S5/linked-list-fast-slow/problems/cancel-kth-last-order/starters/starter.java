import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the order after order i (0 = none); orders are 1..n, and 1 <= k <= n.
    // Remove the k-th order from the end by relinking; return the first order, or 0 if none is left.
    static int removeKthFromEnd(int[] nxt, int head, int k) {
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
