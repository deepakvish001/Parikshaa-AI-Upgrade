import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the right greedy, but the total is an int. Three bills of 10^9 rupees already
    // add up past 2147483647, and the total wraps to a negative number.
    static int leastTotal(int[] prices, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int x : prices) heap.add(x);
        for (int used = 0; used < k; used++) {
            int big = heap.peek();
            if (big == 0) break;
            heap.poll();
            heap.add(big / 2);
        }
        int total = 0;
        for (int x : heap) total += x;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[] prices = new int[n];
            for (int i = 0; i < n; i++) prices[i] = in.nextInt();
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
