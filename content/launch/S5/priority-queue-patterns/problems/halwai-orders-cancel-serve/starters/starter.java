import java.io.*;
import java.util.*;

public class Main {
    // Orders get ids 1, 2, 3, ... in the order they are added.

    // A new order for x rupees arrives.
    static void addOrder(long x) {
        // TODO: your code here
    }

    // Cancel order oid; if it was already served or cancelled, nothing happens.
    static void cancelOrder(int oid) {
        // TODO: your code here
    }

    // Serve the active order with the largest amount (smaller id on a tie) and return its id,
    // or return -1 if no order is active. Suggested: a PriorityQueue with lazy deletion.
    static int serveNext() {
        // TODO: your code here
        return 0;
    }

    // Return how many orders are neither served nor cancelled.
    static int activeCount() {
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
