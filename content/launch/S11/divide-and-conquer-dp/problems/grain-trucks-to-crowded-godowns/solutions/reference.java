import java.io.*;
import java.util.*;

public class Main {
    static void fillRow(long[] base, long[] load, long[] cart, long room, long[] fresh, int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, pick = first;
        long best = Long.MAX_VALUE;
        for (int p = first; p <= Math.min(mid, last); p++) {
            long over = Math.max(0L, load[mid] - load[p] - room);
            long value = base[p] + over * over;
            if (value < best) { best = value; pick = p; }
        }
        fresh[mid] = best + cart[mid];  // viz: mid
        fillRow(base, load, cart, room, fresh, lo, mid - 1, first, pick);
        fillRow(base, load, cart, room, fresh, mid + 1, hi, pick, last);
    }

    // farms x[0..n-1], w[0..n-1]; godowns g[0..m-1], c[0..m-1]. Return the smallest total cost.
    static long leastCost(int n, int m, long[] x, long[] w, long[] g, long[] c) {
        long[] load = new long[n + 1], cart = new long[n + 1], base = new long[n + 1], dp = new long[n + 1];
        for (int i = 0; i < n; i++) load[i + 1] = load[i] + w[i];
        Arrays.fill(dp, 1000000000000000000L);
        dp[0] = 0;
        for (int k = 0; k < m; k++) {
            for (int i = 0; i < n; i++) cart[i + 1] = cart[i] + w[i] * Math.abs(x[i] - g[k]);
            for (int p = 0; p <= n; p++) base[p] = dp[p] - cart[p];
            long[] fresh = new long[n + 1];
            fillRow(base, load, cart, c[k], fresh, 0, n, 0, n);
            dp = fresh;
        }
        return dp[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] x = new long[n], w = new long[n], g = new long[m], c = new long[m];
        for (int i = 0; i < n; i++) { x[i] = in.nextLong(); w[i] = in.nextLong(); }
        for (int i = 0; i < m; i++) { g[i] = in.nextLong(); c[i] = in.nextLong(); }
        System.out.println(leastCost(n, m, x, w, g, c));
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
