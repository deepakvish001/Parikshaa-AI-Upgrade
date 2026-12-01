import java.io.*;
import java.util.*;

public class Main {
    // Acts 1..n are the nodes of a doubly linked list with two sentinels:
    // node 0 is HEAD (before the first act) and node n + 1 is TAIL (after the last act).
    // Because HEAD is node 0, "c = 0" (move to the front) needs no special case.
    static int[] prv, nxt;

    static void moveBlock(int a, int b, int c) {
        // Cut the block a..b out: link the act before a to the act after b.
        int before = prv[a], after = nxt[b];
        nxt[before] = after;
        prv[after] = before;
        // Splice the block in right after c (c = 0 is HEAD, the front).
        int rest = nxt[c];
        nxt[c] = a;
        prv[a] = c;
        nxt[b] = rest;
        prv[rest] = b;  // viz: move
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int tail = n + 1;
        prv = new int[n + 2];
        nxt = new int[n + 2];
        for (int k = 0; k <= tail; k++) {
            prv[k] = k - 1;
            nxt[k] = k + 1;
        }
        nxt[tail] = -1;
        for (int i = 0; i < m; i++) {
            int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
            moveBlock(a, b, c);
        }
        StringBuilder out = new StringBuilder();
        for (int k = nxt[0]; k != tail; k = nxt[k]) {
            if (out.length() > 0) out.append(' ');
            out.append(k);
        }
        System.out.println(out);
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
