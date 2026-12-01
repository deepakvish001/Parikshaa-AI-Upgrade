import java.io.*;
import java.util.*;

public class Main {
    // nxt[i] is the stop after stop i on the morning route (0 = none). Turn every arrow around
    // and return the new first stop.
    static int reverseRoute(int[] nxt, int head) {
        int prev = 0;
        int cur = head;
        while (cur != 0) {
            int after = nxt[cur];  // save the rest of the route before this arrow is turned
            nxt[cur] = prev;  // viz: flip
            prev = cur;
            cur = after;
        }
        return prev;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), head = in.nextInt();
            int[] v = new int[n + 1], nxt = new int[n + 1];
            for (int i = 1; i <= n; i++) v[i] = in.nextInt();
            for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
            head = reverseRoute(nxt, head);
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
