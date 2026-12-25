import java.io.*;
import java.util.*;

public class Main {
    // Return how many x in [L, R] have digitsum(x + D) - digitsum(x) == T.
    static long countReadings(long L, long R, long D, int T) {
        int gap = -T;
        for (long v = D; v > 0; v /= 10) gap += (int) (v % 10);
        if (gap < 0 || gap % 9 != 0 || gap / 9 > 19) return 0;
        return upto(R, D, gap / 9) - upto(L - 1, D, gap / 9);
    }
    static long upto(long limit, long dd, int want) {
        long[][][] dp = new long[2][want + 1][2];
        dp[0][0][0] = 1;
        long nn = limit;
        for (int pos = 0; pos < 19; pos++) {
            int add = (int) (dd % 10), top = (int) (nn % 10);
            dd /= 10;
            nn /= 10;
            long[][][] nw = new long[2][want + 1][2];
            for (int carry = 0; carry < 2; carry++)
                for (int used = 0; used <= want; used++)
                    for (int over = 0; over < 2; over++) {
                        long ways = dp[carry][used][over];
                        if (ways == 0) continue;
                        for (int digit = 0; digit < 10; digit++) {
                            int out = digit + add + carry >= 10 ? 1 : 0;
                            if (used + out > want) continue;
                            int bigger = digit == top ? over : (digit > top ? 1 : 0);
                            nw[out][used + out][bigger] += ways;
                        }
                    }
            dp = nw;
        }
        return dp[0][want][0] + dp[1][want][0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            long L = in.nextLong(), R = in.nextLong(), D = in.nextLong();
            int T = in.nextInt();
            System.out.println(countReadings(L, R, D, T));  // viz: case
        }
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
