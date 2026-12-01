import java.io.*;
import java.util.*;

public class Main {
    // Each day you may buy 1 bag, sell 1 bag you hold, or do nothing.
    // Return the largest profit. Regret greedy: a min-heap of prices;
    // sell today against the cheapest one, and push today's price twice.
    static long bestProfit(int[] price) {
        PriorityQueue<Integer> h = new PriorityQueue<>();
        long profit = 0;  // can pass 10^14: needs long
        for (int p : price) {
            if (!h.isEmpty() && h.peek() < p) {
                profit += p - h.poll();
                h.add(p);  // the undo ticket: a later, higher price can replace this sale
            }
            h.add(p);  // a chance to buy today
        }
        return profit;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken();
        int n = (int) st.nval;
        int[] price = new int[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            price[i] = (int) st.nval;
        }
        System.out.println(bestProfit(price));
    }
}
