import java.io.*;
import java.util.*;

public class Main {
    // A min-heap of {current price, stall}. The top is always the cheapest laddoo on offer.
    // The comparator uses Long.compare, never a subtraction.
    static long minCost(long[] a, long[] d, int k) {
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> {
            if (x[0] != y[0]) return Long.compare(x[0], y[0]);
            return Long.compare(x[1], y[1]);
        });
        for (int i = 0; i < a.length; i++) heap.add(new long[] {a[i], i});
        long total = 0;
        for (int step = 0; step < k; step++) {
            long[] top = heap.poll();
            long price = top[0];
            int i = (int) top[1];
            total += price;  // viz: buy
            // Stall i now asks d[i] more for its next laddoo: put it back with the new price.
            heap.add(new long[] {price + d[i], i});  // viz: raise
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] a = new long[n], d = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) d[i] = in.nextLong();
        System.out.println(minCost(a, d, k));
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
