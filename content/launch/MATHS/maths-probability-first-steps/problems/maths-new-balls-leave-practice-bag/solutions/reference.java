import java.io.*;
import java.util.*;

public class Main {
    static final long M = 998244353L;

    static long power(long base, long exp) {
        long result = 1;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % M;
            base = base * base % M;
            exp >>= 1;
        }
        return result;
    }

    // Return the chance of exactly s new balls out after k draws, modulo M.
    static long newBallChance(int n, int r, int k, int s) {
        if (s > k) return 0;
        long[] stay = new long[s + 1];
        long[] take = new long[s + 1];
        long[] dp = new long[s + 1];
        for (int x = 0; x <= s; x++) {
            long inverse = power(n - x, M - 2);
            stay[x] = (n - r) * inverse % M;
            take[x] = (r - x) * inverse % M;
        }
        dp[0] = 1;
        for (int draw = 0; draw < k; draw++) {
            for (int x = Math.min(s, draw + 1); x > 0; x--) {
                dp[x] = (dp[x] * stay[x] + dp[x - 1] * take[x - 1]) % M;  // viz: move
            }
            dp[0] = dp[0] * stay[0] % M;  // viz: zero
        }
        return dp[s];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int r = in.nextInt();
        int k = in.nextInt();
        int s = in.nextInt();
        System.out.println(newBallChance(n, r, k, s));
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
