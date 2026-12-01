import java.io.*;
import java.util.*;

public class Main {
    // Greedy check: the first cow takes the first stall; each next cow takes the first stall
    // at least d metres after the last cow. Stop as soon as c cows have a stall.
    static int cowsThatFit(long[] x, int c, long d) {
        int placed = 1;
        long last = x[0];
        for (int i = 1; i < x.length; i++) {
            if (x[i] - last >= d) {
                placed++;
                last = x[i];
                if (placed == c) break;
            }
        }
        return placed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        Arrays.sort(x);
        // Last true: the largest d for which c cows fit. d = 0 always works.
        long lo = 0, hi = (x[n - 1] - x[0]) / (c - 1);
        long ans = 0;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            int placed = cowsThatFit(x, c, mid);
            if (placed >= c) {
                ans = mid;   // viz: works
                lo = mid + 1;
            } else {
                hi = mid - 1;   // viz: fails
            }
        }
        System.out.println(ans);   // viz: answer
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
