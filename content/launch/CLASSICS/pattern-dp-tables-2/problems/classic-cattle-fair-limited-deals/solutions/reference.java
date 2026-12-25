import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total profit with at most k deals.
    static long bestProfit(int k, long[] price) {
        k = Math.min(k, price.length / 2);
        long[] free = new long[k + 1];
        long[] hold = new long[k + 1];
        Arrays.fill(hold, -1000000000000000000L);
        for (long today : price) {
            for (int j = 1; j <= k; j++) {
                hold[j] = Math.max(hold[j], free[j - 1] - today);
                if (hold[j] + today > free[j]) {
                    free[j] = hold[j] + today;  // viz: sell
                }
            }
        }
        return free[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = in.nextLong();
        System.out.println(bestProfit(k, price));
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
