import java.io.*;
import java.util.*;

public class Main {
    static int fewestWorkers(int n, int C, int s, int[] t, int[] tool, int[][] rules) {
        int[] need = new int[n];
        for (int[] rule : rules) need[rule[1] - 1] |= 1 << (rule[0] - 1);
        int full = (1 << n) - 1;
        int big = 1000000000;
        int[] dp = new int[(full + 1) * 4];
        java.util.Arrays.fill(dp, big);
        for (int j = 0; j < n; j++)
            if (need[j] == 0) dp[(1 << j) * 4 + tool[j] - 1] = 10000 + t[j];
        for (int mask = 1; mask < full; mask++) {
            int base = mask * 4;  // viz: mask
            for (int j = 0; j < n; j++) {
                if ((mask >> j & 1) != 0 || (need[j] & mask) != need[j]) continue;
                int kind = tool[j] - 1, best = big;
                for (int k = 0; k < 4; k++) {
                    int v = dp[base + k];
                    if (v >= big) continue;
                    int total = v % 10000 + t[j] + (k != kind ? s : 0);
                    int value = total <= C ? v / 10000 * 10000 + total : (v / 10000 + 1) * 10000 + t[j];
                    best = Math.min(best, value);
                }
                int at = (mask | 1 << j) * 4 + kind;
                dp[at] = Math.min(dp[at], best);
            }
        }
        int result = big;
        for (int k = 0; k < 4; k++) result = Math.min(result, dp[full * 4 + k]);
        return result / 10000;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), C = in.nextInt(), s = in.nextInt();
        int[] t = new int[n], tool = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        for (int i = 0; i < n; i++) tool[i] = in.nextInt();
        int[][] rules = new int[m][2];
        for (int i = 0; i < m; i++) {
            rules[i][0] = in.nextInt();
            rules[i][1] = in.nextInt();
        }
        System.out.println(fewestWorkers(n, C, s, t, tool, rules));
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
