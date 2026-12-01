import java.io.*;
import java.util.*;

public class Main {
    // val[i] and nxt[i] are the card number and the next node of node i; node 0 is null.
    // head is the person at the counter, tail the last person in the line (0 when the line is empty).
    static int[] val, nxt;
    static int used, head, tail;

    // Add card v at the end of the line.
    static void join(int v) {
        // TODO: your code here
    }

    // Add card v at the front of the line.
    static void vip(int v) {
        // TODO: your code here
    }

    // Remove the first person and return the card served, or 0 when the line is empty.
    static int serve() {
        // TODO: your code here
        return 0;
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
