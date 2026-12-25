import java.io.*;
import java.util.*;

public class Main {
    static int reverseLinks(int head, int[] nxt) {
        int prev = 0;
        while (head != 0) {
            int after = nxt[head];
            nxt[head] = prev;
            prev = head;
            head = after;
        }
        return prev;
    }

    // nxt[i] is the node after node i, 0 means none. Return the first node that stays.
    static int dropOutdone(int head, int[] nxt, int[] val) {
        head = reverseLinks(head, nxt);
        int keep = head;
        int best = val[head];
        for (int cur = nxt[head]; cur != 0; cur = nxt[cur]) {  // viz: look
            if (val[cur] >= best) {
                best = val[cur];
                keep = cur;
            } else {
                nxt[keep] = nxt[cur];
            }
        }
        return reverseLinks(head, nxt);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] val = new int[n + 1];
        int[] nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            val[i] = in.nextInt();
            nxt[i] = i < n ? i + 1 : 0;
        }
        int at = dropOutdone(1, nxt, val);
        StringBuilder out = new StringBuilder();
        for (int seen = 0; at != 0 && seen < n; seen++) {
            if (seen > 0) out.append(' ');
            out.append(val[at]);
            at = nxt[at];
        }
        System.out.println(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
