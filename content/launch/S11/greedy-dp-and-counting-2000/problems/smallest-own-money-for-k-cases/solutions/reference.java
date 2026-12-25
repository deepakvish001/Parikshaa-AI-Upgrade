import java.io.*;
import java.util.*;

public class Main {
    static long smallestStart(int k, int[] f, int[] g) {
        int n = f.length;
        int[][] cases = new int[n][];
        for (int i = 0; i < n; i++) cases[i] = new int[] {f[i], g[i]};
        Arrays.sort(cases, (a, b) -> {
            int ga = a[1] >= a[0] ? 0 : 1, gb = b[1] >= b[0] ? 0 : 1;
            if (ga != gb) return ga - gb;
            return ga == 0 ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]);
        });
        long[] dp = new long[k + 1];
        Arrays.fill(dp, Long.MAX_VALUE / 4);
        dp[0] = 0;
        for (int i = n - 1; i >= 0; i--) {
            long fee = cases[i][0], back = cases[i][1];
            for (int j = Math.min(k, n - i); j >= 1; j--)
                dp[j] = Math.min(dp[j], Math.max(fee, dp[j - 1] + fee - back));  // viz: front
        }
        return dp[k];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] f = new int[n], g = new int[n];
        for (int i = 0; i < n; i++) {
            f[i] = in.nextInt();
            g[i] = in.nextInt();
        }
        System.out.println(smallestStart(k, f, g));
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
