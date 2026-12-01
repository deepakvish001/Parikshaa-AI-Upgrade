import java.io.*;
import java.util.*;

public class Main {
    // tm[i] is the time of runner node i, nxt[i] the next node (0 = null).
    // The last slot of nxt is a spare node: a dummy in front of the head.
    static int insertSorted(int[] tm, int[] nxt, int head, int node) {
        int dummy = nxt.length - 1;
        nxt[dummy] = head;
        int prev = dummy;
        // Move past every runner whose time is <= the new time: ties stay ahead of the newcomer.
        while (nxt[prev] != 0 && tm[nxt[prev]] <= tm[node]) {
            prev = nxt[prev];  // viz: pass
        }
        nxt[node] = nxt[prev];  // the new node points to the first slower runner (or null)
        nxt[prev] = node;  // viz: link
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), q = in.nextInt();
            int m = n + q;
            int[] bib = new int[m + 2], tm = new int[m + 2], nxt = new int[m + 2];
            // The board as it is: nodes 1..n, already in order.
            for (int i = 1; i <= n; i++) {
                bib[i] = in.nextInt();
                tm[i] = in.nextInt();
                nxt[i] = (i < n) ? i + 1 : 0;
            }
            int head = (n > 0) ? 1 : 0;
            // The new runners: nodes n+1..n+q, inserted one by one.
            for (int i = n + 1; i <= m; i++) {
                bib[i] = in.nextInt();
                tm[i] = in.nextInt();
                head = insertSorted(tm, nxt, head, i);
            }
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(bib[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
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
