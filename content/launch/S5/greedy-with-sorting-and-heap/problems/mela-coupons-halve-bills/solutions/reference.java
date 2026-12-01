import java.io.*;
import java.util.*;

public class Main {
    // Each coupon halves one bill (rounding down), and coupons may stack on the same bill.
    // Greedy: the next coupon always goes on the biggest bill right now, because it saves the most.
    static long leastTotal(long[] prices, int k) {
        PriorityQueue<Long> heap = new PriorityQueue<>(Collections.reverseOrder());  // a max-heap
        for (long x : prices) heap.add(x);
        for (int used = 0; used < k; used++) {
            long big = heap.peek();  // viz: pick
            if (big == 0) break;
            heap.poll();
            long half = big / 2;
            heap.add(half);  // viz: halve
        }
        long total = 0;
        for (long x : heap) total += x;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long[] prices = new long[n];
            for (int i = 0; i < n; i++) prices[i] = in.nextLong();
            out.append(leastTotal(prices, k)).append('\n');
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
