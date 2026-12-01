import java.io.*;
import java.util.*;

public class Main {
    // The pool: node i has value val[i] and next nxt[i]; node 0 is null.
    static int[] val, nxt;
    static int used, head, tail;

    // Add a node with value v at the end of the list, keeping head and tail correct.
    static void pushBack(int v) {
        int node = ++used;
        val[node] = v;
        nxt[node] = 0;  // the new node is the last one: its next is null
        if (head == 0) {
            head = node;  // viz: first
        } else {
            nxt[tail] = node;  // viz: link
        }
        tail = node;  // the tail always moves to the new node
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
            head = 0;
            tail = 0;
            for (int i = 0; i < n; i++) pushBack(in.nextInt());
            int length = 0;
            StringBuilder line = new StringBuilder();
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                length++;
                line.append(val[cur]);  // viz: walk
                line.append(nxt[cur] != 0 ? ' ' : '\n');
            }
            out.append(length).append('\n').append(line);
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
