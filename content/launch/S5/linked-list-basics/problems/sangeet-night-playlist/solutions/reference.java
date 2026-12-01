import java.io.*;
import java.util.*;

public class Main {
    // The playlist lives in an array pool: node k has the song val[k] and the link nxt[k] (-1 = none).
    // Node 0 is a dummy in front of the first song. cur is the current song's node (-1 when the
    // playlist is empty) and prev is the node just before it, so nxt[prev] == cur whenever cur != -1.
    static int[] val, nxt;
    static int used = 1, prev = 0, cur = -1;

    static int newNode(int x) {
        val[used] = x;
        nxt[used] = -1;
        return used++;
    }

    static void addAfter(int x) {
        int k = newNode(x);
        if (cur == -1) {
            // Empty playlist: x becomes the only song and the current one.
            nxt[0] = k;
            prev = 0;
            cur = k;
            return;
        }
        // Link x in right after cur. cur and prev do not change.
        nxt[k] = nxt[cur];
        nxt[cur] = k;  // viz: add
    }

    static void deleteCurrent() {
        if (cur == -1) return;
        // Unlink cur: the node before it now points past it. O(1), because we kept prev.
        nxt[prev] = nxt[cur];
        if (nxt[prev] == -1) prev = 0;  // cur was the last song: start again from the first one
        cur = nxt[prev];  // viz: del
    }

    static void moveNext() {
        if (cur == -1) return;
        if (nxt[cur] == -1) prev = 0;  // from the last song, go back to the first one
        else prev = cur;
        cur = nxt[prev];  // viz: next
    }

    static void goFirst() {
        if (cur == -1) return;
        prev = 0;
        cur = nxt[0];  // viz: first
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        val = new int[n + q + 1];
        nxt = new int[n + q + 1];
        nxt[0] = -1;
        int last = 0;
        for (int i = 0; i < n; i++) {
            int k = newNode(in.nextInt());
            nxt[last] = k;
            last = k;
        }
        prev = 0;
        cur = nxt[0];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String c = in.next();
            if (c.equals("add")) addAfter(in.nextInt());
            else if (c.equals("del")) deleteCurrent();
            else if (c.equals("next")) moveNext();
            else goFirst();
            out.append(cur != -1 ? val[cur] : 0).append('\n');
        }
        if (nxt[0] == -1) {
            out.append("EMPTY\n");
        } else {
            for (int k = nxt[0]; k != -1; k = nxt[k]) out.append(val[k]).append(nxt[k] != -1 ? ' ' : '\n');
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
