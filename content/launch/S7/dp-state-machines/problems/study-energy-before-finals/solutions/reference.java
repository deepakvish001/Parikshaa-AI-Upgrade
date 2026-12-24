import java.io.*;
import java.util.*;

public class Main {
    static long bestMarks(int n, int cap, int[] gain) {
        long[] dp = new long[cap + 1];
        Arrays.fill(dp, -1);
        dp[cap] = 0;
        for (int i = 0; i < n; i++) {
            long[] next = new long[cap + 1];
            Arrays.fill(next, -1);
            for (int e = 0; e <= cap; e++) {
                if (dp[e] < 0) continue;
                int up = Math.min(cap, e + 2);
                next[up] = Math.max(next[up], dp[e]);
                if (e > 0) next[e - 1] = Math.max(next[e - 1], dp[e] + gain[i]);  // viz: study
            }
            dp = next;
        }
        long best = 0;
        for (long v : dp) best = Math.max(best, v);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int cap = in.nextInt();
        int[] gain = new int[n];
        for (int i = 0; i < n; i++) gain[i] = in.nextInt();
        System.out.println(bestMarks(n, cap, gain));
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
