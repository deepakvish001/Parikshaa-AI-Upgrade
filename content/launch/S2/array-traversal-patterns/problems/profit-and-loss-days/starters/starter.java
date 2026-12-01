import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the days that ended above 0.
    static long totalProfit(long[] a) {
        long profit = 0;
        // TODO: your code here
        return profit;
    }

    // Return the sum of the days that ended below 0, as a positive amount.
    static long totalLoss(long[] a) {
        long loss = 0;
        // TODO: your code here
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
