import java.io.*;
import java.util.*;

public class Main {
    // BUG: treats x as a place in the train ("the x-th coach") instead of the coach numbered x.
    static int insertAfter(int[] nxt, int head, int x, int c) {
        if (x == 0) {
            nxt[c] = head;
            return c;
        }
        int at = head;
        for (int s = 1; s < x; s++) at = nxt[at];
        nxt[c] = nxt[at];
        nxt[at] = c;
        return head;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int head = in.nextInt();
        int[] nxt = new int[n + q + 1];
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        for (int k = 1; k <= q; k++) head = insertAfter(nxt, head, in.nextInt(), n + k);
        StringBuilder out = new StringBuilder();
        for (int cur = head; cur != 0; cur = nxt[cur]) {
            if (out.length() > 0) out.append(' ');
            out.append(cur);
        }
        System.out.println(out);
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
