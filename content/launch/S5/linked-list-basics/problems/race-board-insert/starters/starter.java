import java.io.*;
import java.util.*;

public class Main {
    // tm[i] is the time of runner node i, nxt[i] the next node (0 = null).
    // Link node into the list that starts at head, keeping times in increasing order;
    // on a tie the new runner goes after the runners already there. Return the new head.
    static int insertSorted(int[] tm, int[] nxt, int head, int node) {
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
