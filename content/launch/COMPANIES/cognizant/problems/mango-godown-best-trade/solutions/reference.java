import java.io.*;
import java.util.*;

public class Main {
    static long bestProfit(long[] price, int d, long c) {
        long best = 0, cheapest = Long.MAX_VALUE;
        for (int j = d; j < price.length; j++) {
            int i = j - d;
            cheapest = Math.min(cheapest, price[i] - c * i);
            best = Math.max(best, price[j] - c * j - cheapest);  // viz: sell
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int d = in.nextInt();
        long c = in.nextLong();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = in.nextLong();
        System.out.println(bestProfit(price, d, c));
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
