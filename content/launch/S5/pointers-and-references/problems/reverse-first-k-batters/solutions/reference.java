import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the batter after batter i in the order (0 = none). 1 <= k <= length of the order.
    static int reverseFirstK(int[] nxt, int head, int k) {
        int prev = 0;
        int cur = head;
        for (int step = 0; step < k; step++) {
            int after = nxt[cur];  // save the rest before this arrow is turned around
            nxt[cur] = prev;  // viz: turn
            prev = cur;
            cur = after;
        }
        // prev is the old k-th batter, now first. The old first batter (head) is now k-th:
        // join it to cur, the first batter that was not reversed (0 if k is the whole order).
        nxt[head] = cur;  // viz: join
        return prev;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt(), head = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = reverseFirstK(nxt, head, k);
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
