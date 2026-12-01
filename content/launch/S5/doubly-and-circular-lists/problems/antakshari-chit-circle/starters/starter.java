import java.io.*;
import java.util.*;

public class Main {
    // Friends 1..n sit in a circle. chits[i] is the number counted in round i + 1.
    // Return the friends in the order they leave (the last one is the winner).
    // Hint: a circular doubly linked list (nxt[p], prv[p]) lets you walk both ways.
    static int[] leaveOrder(int n, long[] chits) {
        // TODO: your code here
        return new int[0];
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
