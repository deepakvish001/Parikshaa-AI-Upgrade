import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static long k;
    static long[] s, d;

    // How many cells have price <= x? Stops as soon as the count reaches k.
    static long countAtMost(long x) {
        long j = n;   // cells of the current row with price <= x; only moves left as the row goes down
        long total = 0;
        for (int i = 0; i < n; i++) {
            while (j > 0 && s[i] + (j - 1) * d[i] > x) j--;
            if (j == 0) break;
            total += j;
            if (total >= k) return total;   // cap: we only need to know "at least k"
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        k = in.nextLong();
        s = new long[n];
        d = new long[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextLong();
            d[i] = in.nextLong();
        }
        long lo = s[0];                                // the cheapest cell, row 1, column 1
        long hi = s[n - 1] + (long) (n - 1) * d[n - 1];   // the costliest cell, row n, column n
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long cnt = countAtMost(mid);   // viz: probe
            if (cnt >= k) {
                ans = mid;
                hi = mid - 1;   // viz: keep
            } else {
                lo = mid + 1;
            }
        }
        System.out.println(ans);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt() / in.nextLong().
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
