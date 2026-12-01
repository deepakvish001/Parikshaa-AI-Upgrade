import java.util.*;

// A trader sees the price of one bag of rice each day. Each day he may buy 1 bag,
// sell 1 bag he holds, or do nothing. Find the largest profit.
// Regret greedy with a min-heap: sell today against the cheapest price in the heap,
// and push today's price twice. One copy is a ticket to undo today's sale later.
public class Main {
    static long seed = 5;
    static int rnd(int lo, int hi) {
        seed = (seed * 1103515245L + 12345L) % 2147483648L;
        return lo + (int) (seed % (hi - lo + 1));
    }

    static long greedyProfit(int[] price) {
        PriorityQueue<Integer> h = new PriorityQueue<>();  // a min-heap by default
        long profit = 0;
        for (int p : price) {
            if (!h.isEmpty() && h.peek() < p) {
                profit += p - h.poll();
                h.add(p);  // the undo ticket
            }
            h.add(p);  // a chance to buy today
        }
        return profit;
    }

    // Brute force: dp[k] = the most cash while holding k bags.
    static long bruteProfit(int[] price) {
        int n = price.length;
        final long NEG = Long.MIN_VALUE / 4;
        long[] dp = new long[n + 2];
        Arrays.fill(dp, NEG);
        dp[0] = 0;
        for (int p : price) {
            long[] nd = dp.clone();
            for (int k = 0; k <= n; k++) {
                if (dp[k] == NEG) continue;
                nd[k + 1] = Math.max(nd[k + 1], dp[k] - p);
                if (k > 0) nd[k - 1] = Math.max(nd[k - 1], dp[k] + p);
            }
            dp = nd;
        }
        return dp[0];
    }

    public static void main(String[] args) {
        int[] price = {3, 5, 9, 4, 6, 2, 8, 7};
        // Each heap entry is 2 * price + kind: kind 0 = undo that day's sale, kind 1 = buy on that day.
        // On a tie, the undo ticket comes out first.
        PriorityQueue<Integer> h = new PriorityQueue<>();
        long profit = 0;
        StringBuilder out = new StringBuilder();
        for (int day = 0; day < price.length; day++) {
            int p = price[day];
            out.append("day ").append(day + 1).append(", price ").append(p).append(": ");
            if (!h.isEmpty() && h.peek() / 2 < p) {
                int top = h.poll();
                int q = top / 2, kind = top % 2;
                profit += p - q;
                if (kind == 1) out.append("buy at ").append(q).append(", sell now");
                else out.append("undo the sale at ").append(q).append(", sell now");
                out.append(" (+").append(p - q).append("), profit ").append(profit).append("\n");
                h.add(2 * p);
            } else {
                out.append("no sale\n");
            }
            h.add(2 * p + 1);
        }
        out.append("largest profit: ").append(profit).append("\n");

        int tests = 2000, same = 0;
        for (int k = 0; k < tests; k++) {
            int n = rnd(1, 12);
            int[] r = new int[n];
            for (int j = 0; j < n; j++) r[j] = rnd(1, 20);
            if (greedyProfit(r) == bruteProfit(r)) same++;
        }
        out.append("random tests: ").append(same).append(" of ").append(tests).append(" match brute force\n");
        System.out.print(out);
    }
}
