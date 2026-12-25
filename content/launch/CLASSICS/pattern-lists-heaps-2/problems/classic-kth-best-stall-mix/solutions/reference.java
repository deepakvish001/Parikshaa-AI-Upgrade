import java.io.*;
import java.util.*;

public class Main {
    // Return the k-th largest value over all mixes, the empty one included.
    static long kthLargestSum(int[] profit, int k) {
        long best = 0;
        int n = profit.length;
        long[] cost = new long[n];
        for (int i = 0; i < n; i++) {
            if (profit[i] > 0) best += profit[i];
            cost[i] = Math.abs(profit[i]);
        }
        Arrays.sort(cost);
        long loss = 0;
        PriorityQueue<long[]> waiting = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        waiting.add(new long[] {cost[0], 0});
        for (int step = 1; step < k; step++) {
            long[] top = waiting.poll();
            int i = (int) top[1];
            loss = top[0];  // viz: take
            if (i + 1 < n) {
                waiting.add(new long[] {loss + cost[i + 1], i + 1});  // viz: grow
                waiting.add(new long[] {loss + cost[i + 1] - cost[i], i + 1});
            }
        }
        return best - loss;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] profit = new int[n];
        for (int i = 0; i < n; i++) profit[i] = in.nextInt();
        System.out.println(kthLargestSum(profit, k));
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
