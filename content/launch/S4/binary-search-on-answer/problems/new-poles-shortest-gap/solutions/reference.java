import java.io.*;
import java.util.*;

public class Main {
    static long k;
    static long[] gaps;

    // New poles needed so that no gap is longer than x. A gap g needs ceil(g / x) - 1 = (g - 1) / x.
    // It stops early once the count passes k: then the exact count no longer matters.
    static long need(long x) {
        long c = 0;
        for (long g : gaps) {
            c += (g - 1) / x;
            if (c > k) return c;
        }
        return c;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        k = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        gaps = new long[n - 1];
        long mx = 0;
        for (int i = 0; i + 1 < n; i++) {
            gaps[i] = p[i + 1] - p[i];
            mx = Math.max(mx, gaps[i]);
        }
        long lo = 1, hi = mx, ans = mx;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            long c = need(mid);
            if (c <= k) {
                ans = mid;   // viz: yes
                hi = mid - 1;
            } else {
                lo = mid + 1;   // viz: no
            }
        }
        System.out.println(ans);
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
