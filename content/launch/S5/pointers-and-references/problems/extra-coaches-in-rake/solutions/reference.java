import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the coach coupled behind coach i; 0 means "nothing behind".
    static int insertAfter(int[] nxt, int head, int x, int c) {
        if (x == 0) {
            // Front: first hook c to the old first coach, only then move head.
            nxt[c] = head;
            head = c;  // viz: front
        } else {
            // After coach x: c first takes over what was behind x, then x points to c.
            nxt[c] = nxt[x];
            nxt[x] = c;  // viz: after
        }
        return head;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int head = in.nextInt();
        int[] nxt = new int[n + q + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        for (int k = 1; k <= q; k++) {
            int x = in.nextInt();
            int c = n + k;
            head = insertAfter(nxt, head, x, c);
        }
        StringBuilder out = new StringBuilder();
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            if (out.length() > 0) out.append(' ');
            out.append(cur);  // viz: walk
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
