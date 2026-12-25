import java.io.*;
import java.util.*;

public class Main {
    static int[] before, after;
    static long[] dp, fresh;
    static int left = 0, right = -1;
    static long cost = 0;

    static void moveTo(int l, int r) {
        while (right < r) { right++; if (before[right] >= left) cost += right - before[right]; }
        while (left > l) { left--; if (after[left] <= right) cost += after[left] - left; }
        while (right > r) { if (before[right] >= left) cost -= right - before[right]; right--; }
        while (left < l) { if (after[left] <= right) cost -= after[left] - left; left++; }
    }

    static void solve(int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, end = mid - 1, pick = first;
        moveTo(first, end);
        long best = Long.MAX_VALUE, now = cost;
        for (int cut = first; cut <= Math.min(last, end); cut++) {
            if (dp[cut] + now < best) { best = dp[cut] + now; pick = cut; }
            if (after[cut] <= end) now -= after[cut] - cut;
        }
        fresh[mid] = best;  // viz: mid
        solve(lo, mid - 1, first, pick);
        solve(mid + 1, hi, pick, last);
    }

    // crop[0..n-1]. Return the smallest total belt length with exactly k bays.
    static long beltLength(int n, int k, int[] crop) {
        before = new int[n];
        after = new int[n];
        Arrays.fill(before, -1000000000);
        Arrays.fill(after, 1000000000);
        int[] seen = new int[n + 1];
        Arrays.fill(seen, -1);
        for (int i = 0; i < n; i++) {
            if (seen[crop[i]] >= 0) { before[i] = seen[crop[i]]; after[seen[crop[i]]] = i; }
            seen[crop[i]] = i;
        }
        dp = new long[n + 1];
        Arrays.fill(dp, 1000000000000000000L);
        dp[0] = 0;
        for (int layer = 1; layer <= k; layer++) {
            fresh = new long[n + 1];
            Arrays.fill(fresh, 1000000000000000000L);
            solve(layer, n, layer - 1, n - 1);
            dp = fresh;
        }
        return dp[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] crop = new int[n];
        for (int i = 0; i < n; i++) crop[i] = in.nextInt();
        System.out.println(beltLength(n, k, crop));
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
