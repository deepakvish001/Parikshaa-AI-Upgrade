import java.io.*;
import java.util.*;

public class Main {
    static long countWindow(long[] prices, int i, long total, long low, long high) {
        // Base case: every lot is decided; total is the cost of this one pick.
        if (i == prices.length) {
            long hit = (low <= total && total <= high) ? 1 : 0;  // viz: leaf
            return hit;
        }
        // Leap of faith: each call counts the picks of lots i + 1 .. n - 1 that land in the window.
        // total can reach 2 * 10^10, so it is long.
        long skip = countWindow(prices, i + 1, total, low, high);
        long take = countWindow(prices, i + 1, total + prices[i], low, high);
        long both = skip + take;  // viz: back
        return both;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long low = in.nextLong();
            long high = in.nextLong();
            long[] prices = new long[n];
            for (int i = 0; i < n; i++) prices[i] = in.nextLong();
            long ways = countWindow(prices, 0, 0, low, high);
            // The empty pick has total 0 and was counted when low == 0; it is not allowed.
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
