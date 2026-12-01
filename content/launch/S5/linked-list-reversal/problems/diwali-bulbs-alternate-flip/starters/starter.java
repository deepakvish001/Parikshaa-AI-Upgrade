import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the bulb after bulb i (0 = none). In groups of k from the front, flip group 1, keep group 2,
    // flip group 3, and so on (a short last group follows its turn), by relinking. Return the new first bulb.
    static int flipAlternate(int[] nxt, int head, int k) {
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
