import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the coach behind coach i (0 = none); coaches are 1..n.
    // Slot n + 1 is a dummy coach in front of the first one, so removing the first coach needs no special case.
    static int deleteMiddle(int[] nxt, int head) {
        int dummy = nxt.length - 1;
        nxt[dummy] = head;
        int slow = dummy;
        int fast = head;  // viz: start
        // slow starts one place behind fast's start, so it stops just BEFORE the first middle.
        while (nxt[fast] != 0 && nxt[nxt[fast]] != 0) {
            slow = nxt[slow];
            fast = nxt[nxt[fast]];  // viz: move
        }
        int mid = nxt[slow];
        nxt[slow] = nxt[mid];  // viz: unlink
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] val = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) val[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = deleteMiddle(nxt, head);
            if (head == 0) out.append("empty\n");
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(val[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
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
