import java.io.*;
import java.util.*;

public class Main {
    // Walk the circle once from stop 1, then answer each ride with modulo arithmetic.
    static int[] findStops(int n, int[] code, int[] nxt, long[][] queries) {
        // order[i] is the i-th stop on the circle; pos[p] is where stop p sits in that order.
        int[] order = new int[n];
        int[] pos = new int[n + 1];
        int len = 0;
        int p = 1;
        while (true) {
            pos[p] = len;
            order[len++] = p;  // viz: walk
            p = nxt[p];
            if (p == 1) break;
        }
        int[] ans = new int[queries.length];
        for (int i = 0; i < queries.length; i++) {
            long a = queries[i][0], s = queries[i][1], t = queries[i][2];
            // Reduce s and t first, and keep the product in a long.
            long moves = (s % n) * (t % n) % n;
            int end = order[(int) ((pos[(int) a] + moves) % n)];  // viz: hop
            ans[i] = code[end];
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] code = new int[n + 1], nxt = new int[n + 1];
        for (int i = 1; i <= n; i++) code[i] = in.nextInt();
        for (int i = 1; i <= n; i++) nxt[i] = in.nextInt();
        int q = in.nextInt();
        long[][] queries = new long[q][3];
        for (int i = 0; i < q; i++) {
            queries[i][0] = in.nextLong();
            queries[i][1] = in.nextLong();
            queries[i][2] = in.nextLong();
        }
        int[] ans = findStops(n, code, nxt, queries);
        StringBuilder out = new StringBuilder();
        for (int x : ans) out.append(x).append('\n');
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
