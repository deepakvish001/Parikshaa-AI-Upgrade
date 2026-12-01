import java.io.*;
import java.util.*;

// Wrong: every gap fits in int, so lo, hi and mid are int too, and mid = (lo + hi) / 2.
// When the answer is near 2 * 10^9, lo + hi passes 2^31 - 1 and wraps to a negative number.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextLong();
        int[] gaps = new int[n - 1];
        int mx = 0;
        for (int i = 0; i + 1 < n; i++) {
            gaps[i] = (int) (p[i + 1] - p[i]);
            mx = Math.max(mx, gaps[i]);
        }
        int lo = 1, hi = mx, ans = mx;
        while (lo <= hi) {
            int mid = (lo + hi) / 2;
            long c = 0;
            for (int g : gaps) c += (g - 1) / mid;
            if (c <= k) {
                ans = mid;
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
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
