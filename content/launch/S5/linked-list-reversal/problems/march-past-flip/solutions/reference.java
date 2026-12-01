import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the student after student i (0 = none); slot n + 1 is spare and serves as a dummy
    // node in front of the head. Reverse positions l..r (1-based) and return the new head.
    static int reverseBetween(int[] nxt, int n, int head, int l, int r) {
        int dummy = n + 1;
        nxt[dummy] = head;
        int before = dummy;
        for (int step = 0; step < l - 1; step++) before = nxt[before];
        int first = nxt[before];
        int prev = 0;
        int cur = first;
        for (int step = 0; step < r - l + 1; step++) {
            int after = nxt[cur];  // save the rest before this arrow is turned
            nxt[cur] = prev;  // viz: flip
            prev = cur;
            cur = after;
        }
        nxt[before] = prev;  // viz: stitch
        nxt[first] = cur;
        return nxt[dummy];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt(), l = in.nextInt(), r = in.nextInt();
            int[] v = new int[n + 2], nxt = new int[n + 2];
            for (int i = 1; i <= n; i++) v[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = reverseBetween(nxt, n, head, l, r);
            for (int cur = head; cur != 0; cur = nxt[cur]) {
                out.append(v[cur]).append(nxt[cur] != 0 ? ' ' : '\n');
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
