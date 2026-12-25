import java.io.*;
import java.util.*;

public class Main {
    // Return the charge after k laps.
    static long chargeAfterLaps(int n, long c, long e, long k, long[] a) {
        long low = 0, high = c, first = e, total = 0;
        for (long v : a) {
            low = Math.min(c, Math.max(0, low + v));
            high = Math.min(c, Math.max(0, high + v));
            first = Math.min(c, Math.max(0, first + v));  // viz: stretch
            total += v;
        }
        if (total != 0 && k - 1 > c / Math.abs(total)) return total > 0 ? high : low;
        return Math.min(high, Math.max(low, first + (k - 1) * total));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong(), e = in.nextLong(), k = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(chargeAfterLaps(n, c, e, k, a));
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
