import java.io.*;
import java.util.*;

public class Main {
    // Quarry i sells nothing, or lo[i]..hi[i] tonnes for fee[i] + rate[i] * x. Return the cost of at least W tonnes, or -1.
    static long cheapestGravel(int n, int W, int[] lo, int[] hi, int[] fee, int[] rate) {
        long inf = 1000000000000000000L;
        long[] dp = new long[W + 1];
        long[] key = new long[W + 1];
        int[] q = new int[W + 1];
        Arrays.fill(dp, inf);
        dp[0] = 0;
        for (int i = 0; i < n; i++) {
            int a = lo[i], b = hi[i];
            long f = fee[i], r = rate[i];
            long[] nxt = dp.clone();
            for (int u = 0; u <= W; u++) key[u] = dp[u] - r * u;
            int head = 0, tail = 0;
            for (int w = a; w < W; w++) {
                while (tail > head && key[q[tail - 1]] >= key[w - a]) tail--;
                q[tail++] = w - a;
                if (q[head] < w - b) head++;
                nxt[w] = Math.min(nxt[w], key[q[head]] + f + r * w);  // viz: take
            }
            for (int u = Math.max(0, W - b); u <= W; u++) {
                long x = Math.max(a, W - u);
                nxt[W] = Math.min(nxt[W], dp[u] + f + r * x);
            }
            dp = nxt;
        }
        return dp[W] < inf ? dp[W] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int W = in.nextInt();
        int[] lo = new int[n], hi = new int[n], fee = new int[n], rate = new int[n];
        for (int i = 0; i < n; i++) {
            lo[i] = in.nextInt();
            hi[i] = in.nextInt();
            fee[i] = in.nextInt();
            rate[i] = in.nextInt();
        }
        System.out.println(cheapestGravel(n, W, lo, hi, fee, rate));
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
