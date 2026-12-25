import java.io.*;
import java.util.*;

public class Main {
    static long[] low, add;
    static int[] ways;

    static void build(int node, int lo, int hi) {
        ways[node] = hi - lo + 1;
        if (lo == hi) return;
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid);
        build(2 * node + 1, mid + 1, hi);
    }

    static void change(int node, int lo, int hi, int l, int r, long v) {
        if (l <= lo && hi <= r) {
            add[node] += v;
            low[node] += v;
            return;
        }
        int mid = (lo + hi) / 2, a = 2 * node, b = a + 1;
        if (l <= mid) change(a, lo, mid, l, r, v);
        if (r > mid) change(b, mid + 1, hi, l, r, v);
        long best = Math.min(low[a], low[b]);
        ways[node] = (low[a] == best ? ways[a] : 0) + (low[b] == best ? ways[b] : 0);
        low[node] = best + add[node];
    }

    // series has n numbers. Return how many stretches are complete lots.
    static long countLots(int n, int[] series) {
        low = new long[4 * n];
        add = new long[4 * n];
        ways = new int[4 * n];
        build(1, 1, n);
        int[] value = new int[n + 1], tops = new int[n + 1], bottoms = new int[n + 1];
        System.arraycopy(series, 0, value, 1, n);
        Map<Integer, Integer> lastAt = new HashMap<>();
        int up = 0, down = 0;
        long total = 0;
        for (int r = 1; r <= n; r++) {
            int v = value[r];
            change(1, 1, n, lastAt.getOrDefault(v, 0) + 1, r, -1);  // viz: seen
            lastAt.put(v, r);
            while (up > 0 && value[tops[up - 1]] <= v) {
                int j = tops[--up];
                int left = up > 0 ? tops[up - 1] : 0;
                change(1, 1, n, left + 1, j, v - value[j]);
            }
            tops[up++] = r;
            while (down > 0 && value[bottoms[down - 1]] >= v) {
                int j = bottoms[--down];
                int left = down > 0 ? bottoms[down - 1] : 0;
                change(1, 1, n, left + 1, j, value[j] - v);
            }
            bottoms[down++] = r;
            total += ways[1];  // viz: count
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] series = new int[n];
        for (int i = 0; i < n; i++) series[i] = in.nextInt();
        System.out.println(countLots(n, series));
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
