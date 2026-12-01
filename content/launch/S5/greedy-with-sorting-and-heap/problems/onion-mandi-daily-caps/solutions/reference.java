import java.io.*;
import java.util.*;

public class Main {
    // Day i: buy or sell at most cap[i] bags at price[i]. Start and end with no stock worth anything.
    // A min-heap of tickets (price, bags). A ticket at price q means "a bag that could have been
    // bought at q". Selling today at p against the cheapest ticket earns p - q per bag.
    // Two kinds of tickets are pushed each day:
    //   (p, cap)  - today's own bags, which a later day may buy here and sell later;
    //   (p, sold) - undo tickets: a later, higher sale can take over today's sale, earning
    //               the extra (later - p) per bag, as if today had never sold those bags.
    static long bestProfit(long[] price, long[] cap) {
        PriorityQueue<long[]> tickets = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        long profit = 0;
        for (int i = 0; i < price.length; i++) {
            long p = price[i], c = cap[i], sold = 0;
            while (sold < c && !tickets.isEmpty() && tickets.peek()[0] < p) {
                long[] top = tickets.poll();
                long q = top[0], k = top[1];
                long x = Math.min(k, c - sold);
                profit += (p - q) * x;  // viz: sell
                sold += x;
                if (k > x) tickets.add(new long[] {q, k - x});
            }
            if (sold > 0) {
                tickets.add(new long[] {p, sold});  // viz: undo
            }
            tickets.add(new long[] {p, c});
        }
        return profit;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] price = new long[n], cap = new long[n];
            for (int j = 0; j < n; j++) price[j] = in.nextLong();
            for (int j = 0; j < n; j++) cap[j] = in.nextLong();
            out.append(bestProfit(price, cap)).append('\n');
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
