import java.io.*;
import java.util.*;

public class Main {
    // v[L - 1] is the price of length L. Return the best total.
    static long bestPrice(String s, long[] v) {
        int n = s.length();
        int[] pi = new int[n + 1];
        long[] dp = new long[n + 1], best = new long[n + 1];
        int k = 0, j = 0;
        for (int i = 1; i <= n; i++) {
            char ch = s.charAt(i - 1);
            if (i > 1) {
                while (k > 0 && s.charAt(k) != ch) k = pi[k];
                if (s.charAt(k) == ch) k++;
                pi[i] = k;
                while (j > 0 && s.charAt(j) != ch) j = pi[j];
                if (s.charAt(j) == ch) j++;
                while (2 * j > i) j = pi[j];
            }
            dp[i] = v[i - 1] + best[j];  // viz: take
            best[i] = Math.max(dp[i], best[pi[i]]);
        }
        return dp[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        long[] v = new long[s.length()];
        for (int i = 0; i < v.length; i++) v[i] = in.nextLong();
        System.out.println(bestPrice(s, v));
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
