import java.io.*;
import java.util.*;

public class Main {
    // nxt and h are 1-based (index 0 unused); nxt[k] == 0 means kite k is the last one.
    // Returns gap[1..n]: links from kite k to the first strictly higher kite after it, or 0.
    static int[] higherKiteGaps(int head, int[] nxt, int[] h) {
        int n = h.length - 1;
        // 1. Walk the string once and write down the kites in the order they are tied.
        int[] kites = new int[n];
        int len = 0;
        for (int k = head; k != 0; k = nxt[k]) kites[len++] = k;
        // 2. Monotonic stack of positions still waiting for a higher kite: an int array with a top.
        int[] gap = new int[n + 1];
        int[] stk = new int[n];
        int top = 0;
        for (int pos = 0; pos < n; pos++) {
            int cur = h[kites[pos]];
            while (top > 0 && h[kites[stk[top - 1]]] < cur) {
                int low = stk[--top];
                gap[kites[low]] = pos - low;  // viz: found
            }
            stk[top++] = pos;  // viz: wait
        }
        return gap;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), head = in.nextInt();
        int[] nxt = new int[n + 1], h = new int[n + 1];
        for (int k = 1; k <= n; k++) nxt[k] = in.nextInt();
        for (int k = 1; k <= n; k++) h[k] = in.nextInt();
        int[] gap = higherKiteGaps(head, nxt, h);
        StringBuilder out = new StringBuilder();
        for (int k = 1; k <= n; k++) {
            if (k > 1) out.append(' ');
            out.append(gap[k]);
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
