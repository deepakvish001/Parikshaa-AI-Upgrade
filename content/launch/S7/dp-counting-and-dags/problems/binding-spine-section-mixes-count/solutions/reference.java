import java.io.*;
import java.util.*;

public class Main {
    // t holds the thickness of each kind. Return the number of mixes mod 1000000007.
    static int countMixes(int w, int[] t) {
        long[] dp = new long[w + 1];
        dp[0] = 1;
        for (int size : t) {
            for (int x = size; x <= w; x++) {
                dp[x] = (dp[x] + dp[x - size]) % 1000000007;  // viz: add
            }
        }
        return (int) dp[w];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int w = in.nextInt();
        int n = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(countMixes(w, t));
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
