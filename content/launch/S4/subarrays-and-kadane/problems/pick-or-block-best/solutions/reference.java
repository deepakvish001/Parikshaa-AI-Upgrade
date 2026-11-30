import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] v = new long[n];
        for (int i = 0; i < n; i++) v[i] = in.nextLong();
        // (a) Pick: any rounds, at least 1. Take every positive score; if there is none, the best
        // single round. (b) Block: rounds in a row, at least 1. Kadane: start fresh or extend.
        // Totals reach 2 * 10^14, so long.
        long posSum = Math.max(v[0], 0L);
        long top = v[0];
        long cur = v[0];  // best total of a block that ends at the current round
        long best = v[0];  // viz: first
        for (int i = 1; i < n; i++) {
            long x = v[i];
            if (x > 0) posSum += x;
            top = Math.max(top, x);
            cur = Math.max(x, cur + x);  // start fresh at round i, or extend the block that ends at i - 1
            best = Math.max(best, cur);  // viz: round
        }
        long pick = top > 0 ? posSum : top;
        System.out.println(pick + " " + best);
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
