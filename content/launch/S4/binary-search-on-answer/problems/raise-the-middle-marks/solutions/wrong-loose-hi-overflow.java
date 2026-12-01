import java.io.*;
import java.util.*;

public class Main {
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
        int h = (n + 1) / 2;
        long[] up = Arrays.copyOfRange(a, n / 2, n);
        long[] pre = new long[h + 1];
        for (int i = 0; i < h; i++) pre[i + 1] = pre[i] + up[i];
        StringBuilder sb = new StringBuilder();
        for (int t = 0; t < q; t++) {
            long k = in.nextLong();
            // Mistake: hi = median + k is a true bound, but a loose one, and the check multiplies with no cap:
            // with 100 marks below mid = 5 * 10^17, c * mid passes 9.2 * 10^18, wraps negative and "fits".
            long lo = up[0], hi = up[0] + k;
            long ans = lo;
            while (lo <= hi) {
                long mid = lo + (hi - lo) / 2;
                int c = firstAtLeast(up, mid);
                long cost = c * mid - pre[c];
                if (cost <= k) {
                    ans = mid;
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
            sb.append(ans).append('\n');
        }
        System.out.print(sb);
    }
}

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
