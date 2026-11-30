import java.io.*;
import java.util.*;

public class Main {
    // Wrong: each price fits in an int, so the running total is an int too.
    // Three lots of 10^9 already pass 2147483647, the total wraps around,
    // and picks that cost more than that are counted in the wrong place.
    static long countWindow(int[] prices, int i, int total, long low, long high) {
        if (i == prices.length) {
            return (low <= total && total <= high) ? 1 : 0;
        }
        long skip = countWindow(prices, i + 1, total, low, high);
        long take = countWindow(prices, i + 1, total + prices[i], low, high);
        return skip + take;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long low = in.nextLong();
            long high = in.nextLong();
            int[] prices = new int[n];
            for (int i = 0; i < n; i++) prices[i] = in.nextInt();
            long ways = countWindow(prices, 0, 0, low, high);
            if (low == 0) ways--;
            out.append(ways).append('\n');
        }
        System.out.print(out);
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
