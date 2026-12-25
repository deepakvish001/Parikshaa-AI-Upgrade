import java.io.*;
import java.util.*;

public class Main {
    static int size = 1;
    static long[] top, lazy;

    static void add(int node, int lo, int hi, int l, int r, long v) {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) {
            top[node] += v;
            lazy[node] += v;
            return;
        }
        int mid = (lo + hi) / 2;
        add(2 * node, lo, mid, l, r, v);
        add(2 * node + 1, mid + 1, hi, l, r, v);
        top[node] = Math.max(top[2 * node], top[2 * node + 1]) + lazy[node];
    }

    static void put(int at, long value) {
        int node = size + at;
        for (int up = node >> 1; up > 0; up >>= 1) value -= lazy[up];
        top[node] = value;
        for (node >>= 1; node > 0; node >>= 1) top[node] = Math.max(top[2 * node], top[2 * node + 1]) + lazy[node];
    }

    static long largest(int node, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return -2000000000000000000L;
        if (l <= lo && hi <= r) return top[node];
        int mid = (lo + hi) / 2;
        return Math.max(largest(2 * node, lo, mid, l, r), largest(2 * node + 1, mid + 1, hi, l, r)) + lazy[node];
    }

    static long bestScore(int[] flight, int K, long F) {
        int n = flight.length;
        while (size < n + 1) size *= 2;
        top = new long[2 * size];
        lazy = new long[2 * size];
        Arrays.fill(top, -1000000000000000000L);
        int[] last = new int[n + 1], before = new int[n + 1];
        long[] dp = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            int c = flight[i - 1];
            put(i - 1, dp[i - 1]);
            int p = last[c], pp = before[c];
            add(1, 0, size - 1, p, i - 1, 1);
            if (p > 0) add(1, 0, size - 1, pp, p - 1, -1);
            before[c] = p;
            last[c] = i;
            dp[i] = largest(1, 0, size - 1, Math.max(0, i - K), i - 1) - F;  // viz: bag
        }
        return dp[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt();
        long F = in.nextLong();
        int[] flight = new int[n];
        for (int i = 0; i < n; i++) flight[i] = in.nextInt();
        System.out.println(bestScore(flight, K, F));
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
