import java.io.*;
import java.util.*;

public class Main {
    // Make the heights non-decreasing; changing a height by 1 cm costs 1.
    // Keep a max-heap of "levels". The top is the lowest height the slabs so far can end at
    // without paying more. When a new slab x is lower than the top, the two must meet
    // somewhere between x and top: that costs top - x wherever they meet. Then the old top
    // is replaced by x, so a later, even lower slab can still move that pair down.
    static long cheapestCost(long[] a) {
        PriorityQueue<Long> heap = new PriorityQueue<>(Collections.reverseOrder());  // max-heap
        long cost = 0;
        for (long x : a) {
            heap.add(x);  // viz: push
            long top = heap.peek();
            if (top > x) {
                cost += top - x;  // viz: fix
                heap.poll();
                heap.add(x);
            }
        }
        return cost;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] a = new long[n];
            for (int j = 0; j < n; j++) a[j] = in.nextLong();
            out.append(cheapestCost(a)).append('\n');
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
