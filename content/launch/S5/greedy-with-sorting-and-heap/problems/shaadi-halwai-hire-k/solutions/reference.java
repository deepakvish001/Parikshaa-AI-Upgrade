import java.io.*;
import java.util.*;

public class Main {
    // Sort the halwais by arrival day. When halwai i is the last to arrive, the best team is
    // halwai i plus the cheapest of the earlier ones, so keep the k smallest fees seen so far
    // in a max-heap and their sum.
    static long leastCost(long[] arrive, long[] fee, int k, long rent) {
        int n = arrive.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Long.compare(arrive[x], arrive[y]));
        PriorityQueue<Long> heap = new PriorityQueue<>(Collections.reverseOrder());
        long total = 0, best = -1;
        for (int i : order) {
            long a = arrive[i], c = fee[i];
            heap.add(c);
            total += c;  // viz: add
            if (heap.size() > k) {
                long dearest = heap.poll();
                total -= dearest;  // viz: drop
            }
            if (heap.size() == k) {
                long cost = rent * a + total;
                if (best < 0 || cost < best) {
                    best = cost;  // viz: check
                }
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            long rent = in.nextLong();
            long[] arrive = new long[n], fee = new long[n];
            for (int i = 0; i < n; i++) {
                arrive[i] = in.nextLong();
                fee[i] = in.nextLong();
            }
            out.append(leastCost(arrive, fee, k, rent)).append('\n');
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
