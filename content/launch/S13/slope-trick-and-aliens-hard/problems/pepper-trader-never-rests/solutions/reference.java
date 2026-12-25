import java.io.*;
import java.util.*;

public class Main {
    // Put weight w at c, then hand the outermost weight w to the other heap.
    static long lift(PriorityQueue<long[]> src, PriorityQueue<long[]> dst, long c, long w, long off) {
        c -= off;
        src.add(new long[] {c, w});
        long paid = 0;
        while (w > 0) {
            long[] top = src.poll();
            long take = Math.min(top[1], w);
            w -= take;
            paid += take * (c - top[0]);
            dst.add(new long[] {-top[0] - 2 * off, take});
            if (top[1] > take) src.add(new long[] {top[0], top[1] - take});
        }
        return paid;
    }

    // post[i] is the post of day i + 1, for i = 0..n-1. Return the least total cost.
    static long porterCost(int n, int step, int[] post) {
        // left holds (-point - off, weight), right holds (point - off, weight)
        PriorityQueue<long[]> left = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        PriorityQueue<long[]> right = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        left.add(new long[] {0, 1000000000});
        right.add(new long[] {0, 1000000000});
        long off = 0, total = 0;  // total is 2 * step times the cost
        for (int day = 1; day <= n; day++) {
            off += step;
            long a = post[day - 1], wide = 2 * step;
            long lo = a - Math.floorMod(a - day % 2 * step, wide), hi = lo + wide;
            total += lift(left, right, -lo, hi - a, off) + lift(right, left, lo, hi - a, off);
            total += lift(left, right, -hi, a - lo, off) + lift(right, left, hi, a - lo, off);  // viz: day
        }
        return total / (2 * step);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), step = in.nextInt();
        int[] post = new int[n];
        for (int i = 0; i < n; i++) post[i] = in.nextInt();
        System.out.println(porterCost(n, step, post));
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
