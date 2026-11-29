import java.io.*;
import java.util.*;

public class Main {
    // Return a new array: box i holds the profit of day i (earn - cost, can be negative).
    static long[] buildProfit(long[] cost, long[] earn) {
        int n = cost.length;
        long[] profit = new long[n];
        // TODO: your code here
        return profit;
    }

    // Return the sum of all profits.
    static long totalProfit(long[] profit) {
        // TODO: your code here
        return 0;
    }

    // Return the index of the largest profit. On a tie, the first such day.
    static int bestDayIndex(long[] profit) {
        // TODO: your code here
        return 0;
    }

    // Return the length of the longest run of days in a row with profit > 0.
    static int longestRun(long[] profit) {
        // TODO: your code here
        return 0;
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
