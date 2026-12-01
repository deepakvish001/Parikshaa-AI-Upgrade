import java.io.*;
import java.util.*;

public class Main {
    static int flipStretch(int[] nxt, int n, int head, int l, int r) {
        int dummy = n + 1;
        nxt[dummy] = head;
        int before = dummy;
        for (int step = 0; step < l - 1; step++) before = nxt[before];
        int first = nxt[before];
        int prev = 0;
        int cur = first;
        for (int step = 0; step < r - l + 1; step++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        nxt[before] = prev;
        nxt[first] = cur;
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), head = in.nextInt();
        int[] nxt = new int[n + 2];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            flipStretch(nxt, n, head, l, r);  // BUG: the returned head is thrown away; after an order with l = 1 the
            // old head is no longer first, and every later order and the final walk start from the wrong coach
        }
        StringBuilder out = new StringBuilder();
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            out.append(cur).append(nxt[cur] != 0 ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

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
