import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the order after order i (0 = none); orders are 1..n, and 1 <= k <= n.
    // Slot n + 1 is a dummy in front of the first order, so removing the first order needs no special case.
    static int removeKthFromEnd(int[] nxt, int head, int k) {
        int dummy = nxt.length - 1;
        nxt[dummy] = head;
        int lead = dummy, trail = dummy;
        // Open a gap of k between trail and lead.
        for (int i = 0; i < k; i++) {
            lead = nxt[lead];  // viz: gap
        }
        // Stop when lead is ON the last order: then trail is just before the k-th from the end.
        while (nxt[lead] != 0) {
            trail = nxt[trail];
            lead = nxt[lead];  // viz: walk
        }
        nxt[trail] = nxt[nxt[trail]];  // viz: cut
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt(), k = in.nextInt();
            int[] val = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) val[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = removeKthFromEnd(nxt, head, k);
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
