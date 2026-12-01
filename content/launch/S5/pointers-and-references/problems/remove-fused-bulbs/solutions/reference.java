import java.io.*;
import java.util.*;

public class Main {
    // col[i] is the colour of bulb i, nxt[i] the bulb after it (0 = none).
    // Index nxt.length - 1 is a spare slot: a dummy bulb in front of the first one.
    static int removeAll(int[] col, int[] nxt, int head, int v) {
        int dummy = nxt.length - 1;
        nxt[dummy] = head;
        int prev = dummy;
        // Invariant: every bulb up to prev is kept; nxt[prev] is the first bulb not checked yet.
        while (nxt[prev] != 0) {
            int cur = nxt[prev];
            if (col[cur] == v) {
                nxt[prev] = nxt[cur];  // viz: skip
            } else {
                prev = cur;  // viz: keep
            }
        }
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt(), v = in.nextInt();
            int[] col = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) col[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = removeAll(col, nxt, head, v);
            if (head == 0) {
                out.append("EMPTY\n");
                continue;
            }
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(cur).append(nxt[cur] != 0 ? ' ' : '\n');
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
