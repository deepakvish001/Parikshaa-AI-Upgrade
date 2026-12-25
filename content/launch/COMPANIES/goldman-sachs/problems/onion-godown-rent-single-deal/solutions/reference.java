import java.io.*;
import java.util.*;

public class Main {
    // price[0] is the price of day 1. Return {profit, buy day, sell day}.
    static long[] bestDeal(int k, long c, long[] price) {
        long low = Long.MAX_VALUE, buy = 0;
        long[] best = {0, 0, 0};
        for (long s = k + 1; s <= price.length; s++) {
            long b = s - k;
            long key = price[(int) b - 1] - c * b;
            if (key <= low) { low = key; buy = b; }
            long profit = price[(int) s - 1] - c * s - low;  // viz: sell
            if (profit > best[0] || (profit == best[0] && profit > 0 && s - buy < best[2] - best[1])) best = new long[] {profit, buy, s};
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        long c = in.nextLong();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = in.nextLong();
        long[] r = bestDeal(k, c, price);
        System.out.println(r[0] + " " + r[1] + " " + r[2]);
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
