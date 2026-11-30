import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] a = new long[n + 1];   // a[1..n]; a[0] is not a shelf
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // Layer 1: the difference array of the updates. d[n + 1] catches an update that ends at shelf n.
        long[] d = new long[n + 2], fin = new long[n + 1], pre = new long[n + 1];
        long add = 0;
        while (m-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long x = in.nextLong();
            d[l] += x;
            d[r + 1] -= x;   // viz: update
        }
        // Layer 2: one pass turns d into the packets added to each shelf, gives the final stock fin[i],
        // and builds pre[i] = fin[1] + ... + fin[i] for the questions.
        for (int i = 1; i <= n; i++) {
            add += d[i];
            fin[i] = a[i] + add;
            pre[i] = pre[i - 1] + fin[i];   // viz: shelf
        }
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int l = in.nextInt(), r = in.nextInt();
            long ans = pre[r] - pre[l - 1];
            out.append(ans).append('\n');   // viz: query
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
