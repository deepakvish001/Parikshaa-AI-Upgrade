import java.io.*;
import java.util.*;

public class Main {
    // parent[i], t[i], c[i] describe the road of place i, for i = 2..n. Return the least total, or -1.
    static long extraMinutes(int n, int[] parent, long[] t, long[] c) {
        long[] low = new long[n + 1], high = new long[n + 1], at = new long[n + 1];
        boolean[] hasChild = new boolean[n + 1];
        for (int i = 1; i <= n; i++) high[i] = (long) 1e18;
        for (int i = n; i >= 1; i--) {
            if (!hasChild[i]) high[i] = 0;
            if (low[i] > high[i]) return -1;
            if (i > 1) {
                int p = parent[i];
                hasChild[p] = true;
                low[p] = Math.max(low[p], low[i] + t[i]);  // viz: up
                high[p] = Math.min(high[p], high[i] + t[i] + c[i]);
            }
        }
        at[1] = low[1];
        long total = 0;
        for (int i = 2; i <= n; i++) {
            int p = parent[i];
            at[i] = Math.max(low[i], at[p] - t[i] - c[i]);
            total += at[p] - at[i] - t[i];  // viz: down
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] parent = new int[n + 1];
        long[] t = new long[n + 1], c = new long[n + 1];
        for (int i = 2; i <= n; i++) {
            parent[i] = in.nextInt();
            t[i] = in.nextLong();
            c[i] = in.nextLong();
        }
        System.out.println(extraMinutes(n, parent, t, c));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
