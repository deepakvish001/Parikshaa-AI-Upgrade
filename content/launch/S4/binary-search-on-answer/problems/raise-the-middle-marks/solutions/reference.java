import java.io.*;
import java.util.*;

public class Main {
    // First index i with up[i] >= x (up is sorted), or up.length if there is none: how many marks are below x.
    static int firstAtLeast(long[] up, long x) {
        int lo = 0, hi = up.length - 1, ans = up.length;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (up[mid] >= x) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        Arrays.sort(a);
        int h = (n + 1) / 2;                          // the median and every mark above it
        long[] up = Arrays.copyOfRange(a, n / 2, n);  // the upper half, sorted
        long[] pre = new long[h + 1];                 // pre[c] = up[0] + ... + up[c - 1]
        for (int i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];
        StringBuilder sb = new StringBuilder();
        for (int t = 0; t < q; t++) {
            long k = in.nextLong();
            long lo = up[0], hi = up[h - 1] + k / h;   // the median today always works; above hi it costs more than k
            long ans = lo;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                int c = firstAtLeast(up, mid);         // marks of the upper half below mid
                long cost = c * mid - pre[c];          // c * mid <= h * hi stays below 1.1 * 10^18
                if (cost <= k) {
                    ans = mid;   // viz: yes
                    lo = mid + 1;
                } else {
                    hi = mid - 1;   // viz: no
                }
            }
            sb.append(ans).append('\n');
        }
        System.out.print(sb);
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
