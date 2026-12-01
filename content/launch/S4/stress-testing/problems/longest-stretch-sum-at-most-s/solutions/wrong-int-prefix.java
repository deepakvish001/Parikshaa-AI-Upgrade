import java.io.*;
import java.util.*;

// Tempting: the right idea with int prefix sums. A day can be 10^9 in size, so after 3 days
// the running total can pass 2^31 - 1; Java wraps it around without any error.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long S = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] pre = new int[n + 1], best = new int[n + 1];
        int ans = 0;
        for (int r = 1; r <= n; r++) {
            pre[r] = pre[r - 1] + a[r - 1];
            long need = pre[r] - S;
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
            ans = Math.max(ans, r - l);
            best[r] = Math.max(best[r - 1], pre[r]);
        }
        System.out.println(ans);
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
