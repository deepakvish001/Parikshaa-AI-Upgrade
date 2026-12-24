import java.io.*;
import java.util.*;

public class Main {
    static long upto(long n, int k) {
        if (n == 0) return 0;
        String s = Long.toString(n);
        int first = s.charAt(0) - '0';
        long[][] dp = new long[k][10];
        for (int d = 1; d < first; d++) dp[d % k][d]++;
        boolean tight = true;
        int rest = first % k, last = first;
        for (int i = 1; i < s.length(); i++) {
            int limit = s.charAt(i) - '0';
            long[][] nw = new long[k][10];
            for (int r = 0; r < k; r++)
                for (int a = 0; a < 10; a++) {
                    if (dp[r][a] == 0) continue;
                    for (int d = 0; d < 10; d++)
                        if (d != a) nw[(r + d) % k][d] += dp[r][a];
                }
            for (int d = 1; d < 10; d++) nw[d % k][d]++;
            if (tight) {
                for (int d = 0; d < limit; d++)
                    if (d != last) nw[(rest + d) % k][d]++;
                tight = limit != last;
                rest = (rest + limit) % k;
                last = limit;
            }
            dp = nw;  // viz: place
        }
        long total = tight && rest == 0 ? 1 : 0;
        for (int a = 0; a < 10; a++) total += dp[0][a];
        return total;
    }

    static long luckyBills(long lo, long hi, int k) {
        return upto(hi, k) - upto(lo - 1, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long lo = in.nextLong(), hi = in.nextLong();
        int k = in.nextInt();
        System.out.println(luckyBills(lo, hi, k));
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
