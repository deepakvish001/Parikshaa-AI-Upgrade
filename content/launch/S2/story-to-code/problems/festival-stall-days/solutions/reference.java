import java.io.*;
import java.util.*;

public class Main {
    // A new array: box i holds the profit of day i, which can be negative.
    static long[] buildProfit(long[] cost, long[] earn) {
        int n = cost.length;
        long[] profit = new long[n];
        for (int i = 0; i < n; i++) profit[i] = earn[i] - cost[i];
        return profit;
    }

    static long totalProfit(long[] profit) {
        long total = 0;
        for (long x : profit) total += x;
        return total;
    }

    // Move only on a strictly bigger profit, so the first of tied days stays.
    static int bestDayIndex(long[] profit) {
        int best = 0;
        for (int i = 1; i < profit.length; i++)
            if (profit[i] > profit[best]) best = i;
        return best;
    }

    // run = profit days in a row ending today. A day with profit 0 or less ends the run.
    static int longestRun(long[] profit) {
        int longest = 0, run = 0;
        for (int i = 0; i < profit.length; i++) {
            if (profit[i] > 0) run++;
            else run = 0;
            longest = run > longest ? run : longest;  // viz: day
        }
        return longest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] cost = new long[n], earn = new long[n];
        for (int i = 0; i < n; i++) cost[i] = in.nextLong();
        for (int i = 0; i < n; i++) earn[i] = in.nextLong();
        long[] profit = buildProfit(cost, earn);
        System.out.println(totalProfit(profit) + " " + (bestDayIndex(profit) + 1) + " " + longestRun(profit));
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
