import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        // Buy on day a, sell on day b > a: p[b] - p[a] is the sum of the daily changes
        // p[i] - p[i - 1] for i = a + 1 .. b. The best trade is the best block of changes (Kadane).
        // cur = best profit of a trade that sells on day i. Not trading earns 0, so best starts at 0.
        long best = 0;
        long cur = 0;
        for (int i = 1; i < n; i++) {
            long d = p[i] - p[i - 1];
            if (cur < 0) {
                // Every earlier buy day loses money by now: buy on day i - 1 instead (start fresh).
                cur = d;  // viz: fresh
            } else {
                // Keep the same buy day; today's change is added to its profit.
                cur += d;  // viz: extend
            }
            if (cur > best) {
                best = cur;  // viz: better
            }
        }
        System.out.println(best);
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
