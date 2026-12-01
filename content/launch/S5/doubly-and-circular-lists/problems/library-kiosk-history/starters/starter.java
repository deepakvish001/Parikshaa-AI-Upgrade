import java.io.*;
import java.util.*;

public class Main {
    // Keep the history as a doubly linked list: real nodes, or an array pool
    // (name[k], prv[k], nxt[k], -1 = none). cur is the node of the page on the screen.
    static String[] name = new String[50005];
    static int[] prv = new int[50005], nxt = new int[50005];
    static int cur = 0;

    // Open page right after the current one (the forward part is thrown away). Return the page now shown.
    static String visitPage(String page) {
        // TODO: your code here
        return "";
    }

    // Go back k pages, or as far as possible. Return the page now shown.
    static String goBack(long k) {
        // TODO: your code here
        return "";
    }

    // Go forward k pages, or as far as possible. Return the page now shown.
    static String goForward(long k) {
        // TODO: your code here
        return "";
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
