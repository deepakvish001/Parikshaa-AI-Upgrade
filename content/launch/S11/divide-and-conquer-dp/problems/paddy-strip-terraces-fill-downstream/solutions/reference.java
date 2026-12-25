import java.io.*;
import java.util.*;

public class Main {
    static long[] h, reach, ground, dp, fresh;
    static int[][] table;

    static long soil(int p, int end) {
        int level = 31 - Integer.numberOfLeadingZeros(end - p);
        int a = table[level][p], b = table[level][end - (1 << level)];
        int top = h[a] >= h[b] ? a : b;
        return reach[p] - reach[top] + h[top] * (end - top) - (ground[end] - ground[p]);
    }

    static void solve(int lo, int hi, int first, int last) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2, pick = first;
        long best = Long.MAX_VALUE;
        for (int p = first; p <= Math.min(mid - 1, last); p++) {
            long value = dp[p] + soil(p, mid);
            if (value < best) { best = value; pick = p; }
        }
        fresh[mid] = best;  // viz: mid
        solve(lo, mid - 1, first, pick);
        solve(mid + 1, hi, pick, last);
    }

    // h[0..n-1]. Return the smallest total soil with exactly k sections.
    static long leastSoil(int n, int k, long[] heights) {
        h = heights;
        reach = new long[n + 1];
        ground = new long[n + 1];
        int[] stack = new int[n];
        int size = 0;
        for (int i = n - 1; i >= 0; i--) {
            while (size > 0 && h[stack[size - 1]] < h[i]) size--;
            int nxt = size == 0 ? n : stack[size - 1];
            reach[i] = h[i] * (nxt - i) + reach[nxt];
            stack[size++] = i;
        }
        for (int i = 0; i < n; i++) ground[i + 1] = ground[i] + h[i];
        table = new int[13][n];
        for (int i = 0; i < n; i++) table[0][i] = i;
        for (int level = 1, width = 1; 2 * width <= n; level++, width *= 2) {
            for (int i = 0; i + 2 * width <= n; i++) {
                int a = table[level - 1][i], b = table[level - 1][i + width];
                table[level][i] = h[a] >= h[b] ? a : b;
            }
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
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        System.out.println(leastSoil(n, k, h));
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
