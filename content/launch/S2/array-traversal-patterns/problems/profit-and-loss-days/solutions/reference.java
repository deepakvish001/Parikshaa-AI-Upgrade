import java.io.*;
import java.util.*;

public class Main {
    // Add up the days that ended above 0. 10^5 days of 10^9 is 10^14, so the sum is long.
    static long totalProfit(long[] a) {
        long profit = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] > 0) {
                profit += a[i];  // viz: gain
            }
        }
        return profit;
    }

    // Add up the days that ended below 0, as positive amounts: a day of -450 is a loss of 450.
    static long totalLoss(long[] a) {
        long loss = 0;
        for (int i = 0; i < a.length; i++) {
            if (a[i] < 0) {
                loss += -a[i];  // viz: lose
            }
        }
        return loss;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long profit = totalProfit(a);
        long loss = totalLoss(a);
        System.out.println(profit + " " + loss + " " + (profit - loss));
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
