import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        // pre[i] = a[0] + ... + a[i - 1], the net units of the first i days
        // best[i] = max(pre[0], ..., pre[i]); it never goes down, so it can be binary searched
        long[] pre = new long[n + 1], best = new long[n + 1];
        int ans = 0;
        for (int r = 1; r <= n; r++) {
            pre[r] = pre[r - 1] + a[r - 1];
            long need = pre[r] - S;   // days l + 1 .. r are fine exactly when pre[l] >= need
            // closed binary search: smallest l in [0, r - 1] with best[l] >= need, or r if none
            int lo = 0, hi = r - 1, l = r;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                if (best[mid] >= need) {
                    l = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            int cand = r - l;   // the longest good stretch that ends on day r
            ans = Math.max(ans, cand);   // viz: end-at-r
            best[r] = Math.max(best[r - 1], pre[r]);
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
