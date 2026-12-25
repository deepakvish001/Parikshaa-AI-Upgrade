import java.io.*;
import java.util.*;

public class Main {
    static long[] best, add;

    static void shift(int node, long x) {
        best[node] += x;
        add[node] += x;
    }

    static void change(int node, int lo, int hi, int l, int r, long x, boolean put) {
        if (l <= lo && hi <= r) {
            if (put) best[node] = x;
            else shift(node, x);
            return;
        }
        int mid = (lo + hi) / 2;
        if (add[node] != 0) {
            shift(2 * node, add[node]);
            shift(2 * node + 1, add[node]);
            add[node] = 0;
        }
        if (l <= mid) change(2 * node, lo, mid, l, r, x, put);
        if (r > mid) change(2 * node + 1, mid + 1, hi, l, r, x, put);
        best[node] = Math.max(best[2 * node], best[2 * node + 1]);
    }

    static long top(int node, int lo, int hi, int l, int r) {
        if (l <= lo && hi <= r) return best[node];
        int mid = (lo + hi) / 2;
        long res = Long.MIN_VALUE / 4;
        if (l <= mid) res = top(2 * node, lo, mid, l, r);
        if (r > mid) res = Math.max(res, top(2 * node + 1, mid + 1, hi, l, r));
        return res + add[node];
    }

    // meter[0..n-1] are the slips in order. Return the largest total.
    static long bestScore(int n, int limit, long fee, int[] meter) {
        best = new long[4 * n];
        add = new long[4 * n];
        Arrays.fill(best, Long.MIN_VALUE / 4);
        int[] last = new int[n + 1], before = new int[n + 1];
        long[] dp = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            int m = meter[i - 1], near = last[m], far = before[m];
            change(1, 0, n - 1, i - 1, i - 1, dp[i - 1], true);
            change(1, 0, n - 1, near, i - 1, 1, false);
            if (near > 0) change(1, 0, n - 1, far, near - 1, -1, false);
            dp[i] = top(1, 0, n - 1, Math.max(0, i - limit), i - 1) - fee;  // viz: slip
            before[m] = near;
            last[m] = i;
        }
        return dp[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt();
        long fee = in.nextLong();
        int[] meter = new int[n];
        for (int i = 0; i < n; i++) meter[i] = in.nextInt();
        System.out.println(bestScore(n, limit, fee, meter));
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
