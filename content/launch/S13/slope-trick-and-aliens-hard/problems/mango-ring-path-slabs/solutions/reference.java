import java.io.*;
import java.util.*;

public class Main {
    // The least cost when slab 1 is v high.
    static long costAt(long v, int n, long[] height, long[] gap) {
        // bend points: left holds -(point + off), right holds point - off
        PriorityQueue<Long> left = new PriorityQueue<>(2 * n + 2), right = new PriorityQueue<>(2 * n + 2);
        for (int i = 0; i <= n; i++) {
            left.add(-v);
            right.add(v);
        }
        long off = 0, total = Math.abs(v - height[0]);
        for (int i = 1; i < n; i++) {
            off += gap[i - 1];
            long a = height[i];
            left.add(-(a + off));
            long top = -left.poll() - off;
            right.add(top - off);
            right.add(a - off);
            long low = right.poll() + off;
            left.add(-(low + off));
            total += top - low;
        }
        off += gap[n - 1];
        for (long x : left) total += Math.max(0, -x - off - v);
        for (long x : right) total += Math.max(0, v - x - off);
        return total;
    }

    // height[i] and gap[i] belong to slab i + 1, for i = 0..n-1. Return the least cost.
    static long ringCost(int n, long[] height, long[] gap) {
        long lo = Long.MAX_VALUE, hi = 0;
        for (long h : height) {
            lo = Math.min(lo, h);
            hi = Math.max(hi, h);
        }
        while (lo < hi) {
            long mid = (lo + hi) / 2;  // viz: try
            if (costAt(mid, n, height, gap) <= costAt(mid + 1, n, height, gap)) hi = mid;
            else lo = mid + 1;
        }
        return costAt(lo, n, height, gap);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] height = new long[n], gap = new long[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        for (int i = 0; i < n; i++) gap[i] = in.nextInt();
        System.out.println(ringCost(n, height, gap));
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
