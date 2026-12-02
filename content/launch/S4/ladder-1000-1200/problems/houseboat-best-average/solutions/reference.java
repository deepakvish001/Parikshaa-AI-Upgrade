import java.io.*;
import java.util.*;

public class Main {
    static int n, k;
    static long[] P;  // P[i] = p[1] + ... + p[i], up to 2 * 10^14 in size

    // Is there a stretch of at least k days with average >= m? With Q[i] = P[i] - m * i, we
    // need Q[i] >= min(Q[0..i - k]) for some i >= k.
    static boolean reachable(long m) {
        long low = Long.MAX_VALUE;
        for (int i = k; i <= n; i++) {
            long j = i - k;
            low = Math.min(low, P[(int) j] - m * j);  // m is long, so m * j is a long product
            if (P[i] - m * i >= low) return true;
        }
        return false;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        k = in.nextInt();
        P = new long[n + 1];
        long lo = Long.MAX_VALUE, hi = Long.MIN_VALUE;
        for (int i = 1; i <= n; i++) {
            long x = in.nextLong();
            P[i] = P[i - 1] + x;
            lo = Math.min(lo, x);
            hi = Math.max(hi, x);
        }
        // Every average lies between the smallest and the largest day, and lo always works.
        long ans = lo;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;  // hi - lo >= 0, so this rounds down
            if (reachable(mid)) {
                ans = mid;
                lo = mid + 1;  // viz: yes
            } else {
                hi = mid - 1;  // viz: no
            }
        }
        System.out.println(ans);  // viz: done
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
