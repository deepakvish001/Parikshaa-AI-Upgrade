import java.io.*;
import java.util.*;

public class Main {
    static int bestProfit(int[] prices, int rent, int fee) {
        int freeMoney = 0, held = -prices[0];
        for (int i = 1; i < prices.length; i++) {
            int kept = held - rent;
            int sold = kept + prices[i] - fee;
            held = Math.max(kept, freeMoney - prices[i]);
            freeMoney = Math.max(freeMoney, sold);  // viz: day
        }
        return freeMoney;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), rent = in.nextInt(), fee = in.nextInt();
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = in.nextInt();
        System.out.println(bestProfit(prices, rent, fee));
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
