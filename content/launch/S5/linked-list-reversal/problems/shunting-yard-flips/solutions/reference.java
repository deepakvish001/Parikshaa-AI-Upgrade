import java.io.*;
import java.util.*;

public class Main {
    // Follows `steps` links from `start` and returns where it stops.
    static int walkFrom(int[] nxt, int start, int steps) {
        for (int i = 0; i < steps; i++) start = nxt[start];
        return start;
    }

    // nxt[i] is the coach after coach i (0 = none); slot 0 is the dummy, nxt[0] is the front coach.
    // Cuts out the coaches at places l..r, turns the piece around, and couples it after the p-th coach of the
    // rake that is left (p = 0: at the front).
    static void shunt(int[] nxt, int l, int r, int p) {
        // 1. Cut. a is the coach just before the piece (the dummy when l = 1).
        int a = walkFrom(nxt, 0, l - 1);
        int first = nxt[a];  // the piece's first coach; after the turn it is the piece's last
        int prev = 0, cur = first;
        for (int i = 0; i < r - l + 1; i++) {
            int after = nxt[cur];
            nxt[cur] = prev;  // viz: turn
            prev = cur;
            cur = after;
        }
        // Now prev is the piece's new first coach, nxt[first] = 0, and cur is the coach after the piece (or 0).
        nxt[a] = cur;  // viz: cut
        // 2. Paste. The rake that is left is a proper chain from the dummy, so place p is simply p steps away.
        int b = walkFrom(nxt, 0, p);
        nxt[first] = nxt[b];
        nxt[b] = prev;  // viz: paste
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), q = in.nextInt(), head = in.nextInt();
            int[] nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            nxt[0] = head;  // the dummy in front of the rake
            while (q-- > 0) {
                int l = in.nextInt(), r = in.nextInt(), p = in.nextInt();
                shunt(nxt, l, r, p);
            }
            for (int cur = nxt[0]; cur != 0; cur = nxt[cur]) {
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
