import java.io.*;
import java.util.*;

public class Main {
    static int head;

    static int walkFrom(int[] nxt, int start, int steps) {
        for (int i = 0; i < steps; i++) start = nxt[start];
        return start;
    }

    // No dummy: the front coach is kept in the variable head, and the front is handled with ifs.
    static void shunt(int[] nxt, int l, int r, int p) {
        int a = (l == 1) ? 0 : walkFrom(nxt, head, l - 2);  // the coach before the piece, 0 if none
        int first = (a == 0) ? head : nxt[a];
        int prev = 0, cur = first;
        for (int i = 0; i < r - l + 1; i++) {
            int after = nxt[cur];
            nxt[cur] = prev;
            prev = cur;
            cur = after;
        }
        // BUG: when l = 1 the front coach was cut out with the piece, so head must become cur. That case is
        // missing: head still names a coach of the piece.
        if (a != 0) nxt[a] = cur;
        if (p == 0) {
            nxt[first] = head;
            head = prev;
        } else {
            int b = walkFrom(nxt, head, p - 1);
            nxt[first] = nxt[b];
            nxt[b] = prev;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), q = in.nextInt();
            head = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            while (q-- > 0) {
                int l = in.nextInt(), r = in.nextInt(), p = in.nextInt();
                shunt(nxt, l, r, p);
            }
            int cur = head;
            for (int i = 0; i < n; i++) {  // print n coaches
                out.append(cur).append(i + 1 < n ? ' ' : '\n');
                cur = nxt[cur];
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
