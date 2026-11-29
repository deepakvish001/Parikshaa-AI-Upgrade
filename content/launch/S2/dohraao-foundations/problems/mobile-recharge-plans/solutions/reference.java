import java.io.*;
import java.util.*;

public class Main {
    // How many recharges of `days` days cover `need` days: need / days rounded UP,
    // done with whole numbers only.
    static long timesNeeded(long need, long days) {
        return (need + days - 1) / days;
    }

    static long cheapest(long[] prices, long[] days, long budget, long need) {
        long best = -1;  // -1 means "no plan fits the budget yet"
        for (int p = 0; p < prices.length; p++) {
            long times = timesNeeded(need, days[p]);
            long cost = times * prices[p];  // viz: try
            if (cost <= budget && (best == -1 || cost < best)) {
                best = cost;  // viz: better
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), t = in.nextInt();
        long[] prices = new long[k], days = new long[k];
        for (int p = 0; p < k; p++) {
            prices[p] = in.nextLong();
            days[p] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            long budget = in.nextLong(), need = in.nextLong();
            long best = cheapest(prices, days, budget, need);
            out.append(best != -1 ? Long.toString(best) : "NONE").append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
