import java.io.*;
import java.util.*;

public class Main {
    static int priceOf(int[] cost, long value) {
        int total = 0;
        while (value > 0) { total += cost[(int) (value % 10)]; value /= 10; }
        return total;
    }

    static long upTo(int[] cost, long limit, long k) {
        long[][] dp = new long[4][343];
        dp[1][171] = 1;
        long found = 0;
        while (limit > 0) {
            int top = (int) (limit % 10), add = (int) (k % 10);
            limit /= 10;
            k /= 10;
            long[][] after = new long[4][343];
            for (int state = 0; state < 4; state++) {
                int carry = state / 2, fits = state % 2;  // viz: state
                for (int digit = 0; digit < 10; digit++) {
                    int total = digit + add + carry;
                    int over = total >= 10 ? 1 : 0;
                    int still = digit < top || (digit == top && fits == 1) ? 1 : 0;
                    int delta = cost[total - 10 * over] - cost[digit];
                    boolean endsHere = digit > 0 && (limit > 0 || still == 1);
                    int tail = endsHere ? priceOf(cost, k + over) : 0;
                    for (int diff = 0; diff < 343; diff++) {
                        long ways = dp[state][diff];
                        if (ways == 0) continue;
                        after[over * 2 + still][diff + delta] += ways;
                        if (endsHere && diff + delta + tail < 171) found += ways;
                    }
                }
            }
            dp = after;
        }
        return found;
    }

    // cost[d] is the price of digit d. Count x in lo..hi with price(x + k) < price(x).
    static long cheaperBoats(int[] cost, long lo, long hi, long k) {
        return upTo(cost, hi, k) - upTo(cost, lo - 1, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] cost = new int[10];
        for (int i = 0; i < 10; i++) cost[i] = in.nextInt();
        long lo = in.nextLong(), hi = in.nextLong(), k = in.nextLong();
        System.out.println(cheaperBoats(cost, lo, hi, k));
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
