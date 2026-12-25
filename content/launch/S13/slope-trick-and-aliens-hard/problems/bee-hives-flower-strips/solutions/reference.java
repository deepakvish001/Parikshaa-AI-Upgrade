import java.io.*;
import java.util.*;

public class Main {
    // heap[s] keeps {signed point - shift[s], weight}; the sign makes the inner bend the smallest
    static List<PriorityQueue<long[]>> heap = new ArrayList<>();
    static long[] shift = {0, 0};

    // Put weight w at c, then hand the innermost weight w to the other heap (at a tie, the new one).
    static long lift(int side, long c, long w) {
        PriorityQueue<long[]> src = heap.get(side), dst = heap.get(1 - side);
        long both = shift[0] + shift[1], paid = 0, got = 0;
        c -= shift[side];
        while (got < w && !src.isEmpty() && src.peek()[0] < c) {
            long[] top = src.poll();
            long take = Math.min(top[1], w - got);
            got += take;
            paid += take * (c - top[0]);
            dst.add(new long[] {-top[0] - both, take});
            if (top[1] > take) src.add(new long[] {top[0], top[1] - take});
        }
        if (got > 0) src.add(new long[] {c, got});
        if (got < w) dst.add(new long[] {-c - both, w - got});
        return paid;
    }

    // low[i] and high[i] belong to hives i + 1 and i + 2. Return the least cost or -1.
    static long frameMoves(int n, int[] now, int[] low, int[] high) {
        for (int s = 0; s < 2; s++) heap.add(new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0])));
        long total = 0, first = 0, last = 1000000000000000000L;  // possible frames in this hive: first..last
        int up = 0;  // the heap that now holds the bends of the rising part
        for (int i = 0; i < n; i++) {
            if (i > 0) {
                long from = Math.max(0, low[i - 1] - last);
                last = high[i - 1] - first;
                first = from;
                if (first > last) return -1;
                up = 1 - up;
                shift[up] += high[i - 1];
                shift[1 - up] -= low[i - 1];
            }
            total += lift(up, 0, 4L * n);
            total += lift(up, now[i], 1);
            total += lift(1 - up, -now[i], 1);  // viz: hive
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] now = new int[n], low = new int[n - 1], high = new int[n - 1];
        for (int i = 0; i < n; i++) now[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) low[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) high[i] = in.nextInt();
        System.out.println(frameMoves(n, now, low, high));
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
