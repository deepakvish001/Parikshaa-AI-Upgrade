import java.io.*;
import java.util.*;

public class Main {
    // low[i], high[i] is the range of day i (0-based). Return the smallest arrivals, or -1.
    static long fewestArrivals(int n, long x, long y, long[] low, long[] high) {
        long[] lo = low.clone(), hi = high.clone();
        for (int i = n - 2; i >= 0; i--) {
            lo[i] = Math.max(lo[i], lo[i + 1] - x);
            hi[i] = Math.min(hi[i], hi[i + 1] + y);
        }
        for (int i = 0; i < n; i++)
            if (lo[i] > hi[i]) return -1;
        long count = hi[0], total = 0;
        for (int i = 1; i < n; i++) {
            long after = Math.min(Math.max(count, lo[i]), hi[i]);  // viz: day
            total += Math.max(0, after - count);
            count = after;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long x = in.nextLong(), y = in.nextLong();
        long[] low = new long[n], high = new long[n];
        for (int i = 0; i < n; i++) {
            low[i] = in.nextLong();
            high[i] = in.nextLong();
        }
        System.out.println(fewestArrivals(n, x, y, low, high));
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
