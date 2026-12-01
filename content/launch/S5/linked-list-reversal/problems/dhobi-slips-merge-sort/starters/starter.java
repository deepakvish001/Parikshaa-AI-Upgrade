import java.io.*;
import java.util.*;

public class Main {
    // val[i] is the room number on slip i, nxt[i] the next slip (0 = none). Sort the chain from head by room
    // number with merge sort, by relinking (no arrays of slips); equal room numbers keep their order. Return the new head.
    static int sortList(int[] val, int[] nxt, int head) {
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
