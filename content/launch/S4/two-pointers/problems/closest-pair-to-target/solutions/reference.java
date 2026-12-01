import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        long[] a = new long[n];  // already sorted
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // Best so far: difference bd, sum bs, and the pair bx <= by. bd starts above any real difference.
        long bd = 4000000000L, bs = 0, bx = 0, by = 0;
        int l = 0, r = n - 1;
        while (l < r) {
            long s = a[l] + a[r];  // viz: try
            long d = Math.abs(s - t);
            // Smaller difference wins; on a tie the smaller sum, then the smaller first weight.
            if (d < bd || (d == bd && (s < bs || (s == bs && a[l] < bx)))) {
                bd = d; bs = s; bx = a[l]; by = a[r];  // viz: better
            }
            if (s < t) l++;  // too light: only a heavier left sack can help
            else r--;        // too heavy (or exact): only a lighter right sack can help
        }
        System.out.println(bd + " " + bx + " " + by);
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
