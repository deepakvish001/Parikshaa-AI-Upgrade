import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] h = new long[n + 1];  // 1-based: h[1..n]
        for (int i = 1; i <= n; i++) h[i] = in.nextLong();
        // Gap i lies between step i and step i + 1, for i = 1..n - 1.
        // pre[i] = effort of gaps 1..i, pre[0] = 0. Up to 3 * 10^13, so long.
        long[] pre = new long[n];
        for (int i = 1; i < n; i++) {
            long gap = Math.abs(h[i + 1] - h[i]);
            pre[i] = pre[i - 1] + gap;  // viz: gap
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            int l = in.nextInt(), r = in.nextInt();
            if (l > r) {
                int t = l; l = r; r = t;  // viz: swap
            }
            // From step l to step r we cross gaps l, l + 1, ..., r - 1 (none when l = r).
            long effort = pre[r - 1] - pre[l - 1];
            out.append(effort).append('\n');  // viz: query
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
