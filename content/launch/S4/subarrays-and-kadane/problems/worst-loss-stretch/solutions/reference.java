import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] v = new long[n];
        for (int i = 0; i < n; i++) v[i] = in.nextLong();
        // Kadane for the smallest total. cur = smallest total of a stretch ending on the current day.
        // Totals reach -2 * 10^14, so long. worst starts at day 1 alone, not at 0.
        long cur = v[0];
        long worst = v[0];  // viz: first
        for (int i = 1; i < n; i++) {
            long x = v[i];
            if (cur > 0) {
                // The stretch so far is a profit, so it only makes the loss smaller: start fresh.
                cur = x;  // viz: fresh
            } else {
                // cur <= 0: carrying the earlier days makes the total smaller (or keeps it).
                cur += x;  // viz: extend
            }
            if (cur < worst) {
                worst = cur;  // viz: worse
            }
        }
        System.out.println(worst);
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
