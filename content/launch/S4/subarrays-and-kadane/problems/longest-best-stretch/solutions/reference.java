import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        // Kadane with lengths. cur, curLen: the best total of a block that ends today, and the
        // most days such a block can have. Start every value from day 1, never from 0.
        // Totals reach 2 * 10^14, so long.
        long cur = p[0];
        int curLen = 1;
        long best = p[0];
        int bestLen = 1;  // viz: first
        for (int i = 1; i < n; i++) {
            long x = p[i];
            if (cur >= 0) {
                // Extend. A running total of exactly 0 loses nothing and keeps the extra days.
                cur += x;
                curLen++;  // viz: extend
            } else {
                cur = x; curLen = 1;  // viz: fresh
            }
            if (cur > best || (cur == best && curLen > bestLen)) {
                best = cur; bestLen = curLen;  // viz: better
            }
        }
        System.out.println(best + " " + bestLen);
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
