import java.io.*;
import java.util.*;

public class Main {
    // lo and hi are strings of the same length. Return the count modulo 1000000007.
    static long countBothWays(String lo, String hi) {
        final long MOD = 1000000007L;
        int w = lo.length();
        long[] ways = new long[36];
        ways[(1 * 2 + 1) * 9 + 4] = 1;
        for (int i = 0; i < w; i++) {
            int low = lo.charAt(i) - '0', high = hi.charAt(i) - '0';
            int mirrorLow = lo.charAt(w - 1 - i) - '0', mirrorHigh = hi.charAt(w - 1 - i) - '0';
            long[] nxt = new long[36];
            for (int s = 0; s < 36; s++) {
                if (ways[s] == 0) continue;
                int tl = s / 18, th = s / 9 % 2, a = s % 9 / 3, b = s % 3;
                for (int d = tl == 1 ? low : 0; d <= (th == 1 ? high : 9); d++) {
                    int na = d == mirrorLow ? a : (d > mirrorLow ? 2 : 0);
                    int nb = d == mirrorHigh ? b : (d > mirrorHigh ? 2 : 0);
                    int t = ((tl == 1 && d == low ? 2 : 0) + (th == 1 && d == high ? 1 : 0)) * 9 + na * 3 + nb;
                    nxt[t] = (nxt[t] + ways[s]) % MOD;
                }
            }
            ways = nxt;  // viz: place
        }
        long total = 0;
        for (int s = 0; s < 36; s++)
            if (s % 9 / 3 >= 1 && s % 3 <= 1) total = (total + ways[s]) % MOD;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String lo = in.next();
        String hi = in.next();
        System.out.println(countBothWays(lo, hi));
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
