import java.io.*;
import java.util.*;

public class Main {
    // The original cards are nodes 1..n (val[p], nxt[p], bud[p]; 0 = none); the arrays have
    // room for 2n + 1 nodes. Fill a deep copy as nodes n+1..2n: the k-th card of the list
    // (k = 0 for the head) becomes node n + 1 + k, and every arrow of the copy points into the copy.
    static void copyRoster(int n, int head, int[] val, int[] nxt, int[] bud) {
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
