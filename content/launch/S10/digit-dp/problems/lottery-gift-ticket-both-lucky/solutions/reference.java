import java.io.*;
import java.util.*;

public class Main {
    static long upto(long n, long k, int m, int addSum) {
        int positions = Math.max(Long.toString(n).length(), Long.toString(k).length());
        long[][][][] ways = new long[2][21][100][2];
        ways[0][0][0][0] = 1;
        long bound = n, add = k;
        for (int p = 0; p < positions; p++) {
            int top = (int) (bound % 10), a = (int) (add % 10);
            bound /= 10;
            add /= 10;
            long[][][][] nxt = new long[2][21][100][2];
            for (int carry = 0; carry < 2; carry++)
                for (int carries = 0; carries <= p; carries++)
                    for (int s = 0; s < m; s++)
                        for (int above = 0; above < 2; above++) {
                            long w = ways[carry][carries][s][above];
                            if (w == 0) continue;
                            for (int d = 0; d < 10; d++) {
                                int c = d + a + carry >= 10 ? 1 : 0;
                                int over = (d > top || (d == top && above == 1)) ? 1 : 0;
                                nxt[c][carries + c][(s + d) % m][over] += w;
                            }
                        }
            ways = nxt;  // viz: digit
        }
        long total = 0;
        for (int carry = 0; carry < 2; carry++)
            for (int carries = 0; carries <= positions; carries++)
                if (((addSum - 9 * carries) % m + m) % m == 0) total += ways[carry][carries][0][0];
        return total;
    }

    // Return how many x in [lo, hi] have x and x + k both lucky.
    static long luckyPairs(long lo, long hi, long k, int m) {
        int addSum = 0;
        for (long t = k; t > 0; t /= 10) addSum += (int) (t % 10);
        return upto(hi, k, m, addSum) - upto(lo - 1, k, m, addSum);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long lo = in.nextLong();
        long hi = in.nextLong();
        long k = in.nextLong();
        int m = in.nextInt();
        System.out.println(luckyPairs(lo, hi, k, m));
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
