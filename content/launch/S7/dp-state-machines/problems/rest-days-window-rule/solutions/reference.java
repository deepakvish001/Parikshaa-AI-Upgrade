import java.io.*;
import java.util.*;

public class Main {
    static int bestBreaks(int n, int w, int r, int[] joy) {
        int size = 1 << (w - 1), full = size - 1;
        int[] dp = new int[size];
        Arrays.fill(dp, -1);
        dp[0] = 0;
        for (int i = 0; i < n; i++) {
            int[] next = new int[size];
            Arrays.fill(next, -1);
            for (int mask = 0; mask < size; mask++) {
                int value = dp[mask];
                if (value < 0) continue;
                int study = (mask << 1) & full;
                next[study] = Math.max(next[study], value);
                if (Integer.bitCount(mask) < r) {
                    int off = ((mask << 1) | 1) & full;
                    next[off] = Math.max(next[off], value + joy[i]);
                }
            }
            dp = next;  // viz: day
        }
        int best = 0;
        for (int v : dp) best = Math.max(best, v);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int w = in.nextInt();
        int r = in.nextInt();
        int[] joy = new int[n];
        for (int i = 0; i < n; i++) joy[i] = in.nextInt();
        System.out.println(bestBreaks(n, w, r, joy));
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
