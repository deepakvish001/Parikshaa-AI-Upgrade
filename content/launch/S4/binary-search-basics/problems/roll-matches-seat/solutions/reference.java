import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        // Seats are 1-based: a[1..n], a[0] is unused.
        long[] a = new long[n + 1];
        for (int i = 1; i <= n; i++) a[i] = in.nextLong();
        // The cards rise by at least 1 per seat, so a[i] - i never goes down.
        // Find the first seat with a[i] - i >= 0 in the closed range [lo, hi];
        // ans = -1 until such a seat is seen.
        int lo = 1, hi = n;
        int ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // viz: mid
            if (a[mid] - mid >= 0) {
                ans = mid;
                hi = mid - 1;  // viz: left
            } else {
                lo = mid + 1;  // viz: right
            }
        }
        // Seat ans is the first with a[ans] >= ans. It is a match only if the card is exactly ans.
        ans = (ans != -1 && a[ans] == ans) ? ans : -1;  // viz: check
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
