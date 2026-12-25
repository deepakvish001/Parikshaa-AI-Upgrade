import java.io.*;
import java.util.*;

public class Main {
    static long[] total, moment, dp, fresh;

    static void solve(int side, int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, pick = first;
        long end = mid - 1, best = Long.MAX_VALUE;
        for (int p = first; p <= Math.min((int) end, last); p++) {
            long grain = total[mid] - total[p], turn = moment[mid] - moment[p];
            long value = dp[p] + (side == 0 ? turn - p * grain : end * grain - turn);
            if (value < best) { best = value; pick = p; }
        }
        fresh[mid] = Math.min(fresh[mid], best);  // viz: mid
        solve(side, lo, mid - 1, first, pick);
        solve(side, mid + 1, hi, pick, last);
    }

    // w[0..n-1]. Return the smallest total cost with exactly k sections.
    static long leastMoving(int n, int k, long[] w) {
        total = new long[n + 1];
        moment = new long[n + 1];
        for (int i = 0; i < n; i++) {
            total[i + 1] = total[i] + w[i];
            moment[i + 1] = moment[i] + w[i] * i;
        }
        dp = new long[n + 1];
        Arrays.fill(dp, 1000000000000000000L);
        dp[0] = 0;
        for (int layer = 1; layer <= k; layer++) {
            fresh = new long[n + 1];
            Arrays.fill(fresh, 1000000000000000000L);
            for (int side = 0; side < 2; side++) solve(side, layer, n, layer - 1, n - 1);
            dp = fresh;
        }
        return dp[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[] w = new long[n];
        for (int i = 0; i < n; i++) w[i] = in.nextLong();
        System.out.println(leastMoving(n, k, w));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
