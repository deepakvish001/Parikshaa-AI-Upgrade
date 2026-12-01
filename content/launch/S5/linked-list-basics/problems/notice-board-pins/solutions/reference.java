import java.io.*;
import java.util.*;

public class Main {
    // The pool: node i has value val[i] and next nxt[i]; node 0 is null.
    static int[] val, nxt;
    static int used;

    // Make a new node with value v in front of the list that starts at head. Return the new head.
    static int pushFront(int head, int v) {
        int node = ++used;  // the next free slot of the pool
        val[node] = v;
        nxt[node] = head;  // the new node points to the old first node (0 if the list was empty)
        return node;  // viz: push
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            val = new int[n + 1];
            nxt = new int[n + 1];
            used = 0;
            int head = 0;
            for (int i = 0; i < n; i++) head = pushFront(head, in.nextInt());
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(val[cur]);  // viz: walk
                out.append(nxt[cur] != 0 ? ' ' : '\n');
            }
        }
        System.out.print(out);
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
