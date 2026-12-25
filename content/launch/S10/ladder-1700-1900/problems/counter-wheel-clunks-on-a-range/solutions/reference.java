import java.io.*;
import java.util.*;

public class Main {
    // count x in [0, limit] whose addition with k has exactly c carries
    static long upto(long limit, long k, int c) {
        if (limit < 0) return 0;
        long[][][] ways = new long[2][20][2];
        ways[0][0][0] = 1;
        for (long a = limit, b = k; a > 0 || b > 0; a /= 10, b /= 10) {
            int top = (int) (a % 10), add = (int) (b % 10);
            long[][][] next = new long[2][20][2];
            for (int carry = 0; carry < 2; carry++)
                for (int used = 0; used < 20; used++)
                    for (int big = 0; big < 2; big++) {
                        long w = ways[carry][used][big];
                        if (w == 0) continue;
                        for (int d = 0; d < 10; d++) {
                            int out = d + add + carry >= 10 ? 1 : 0;
                            int now = d == top ? big : (d > top ? 1 : 0);
                            next[out][used + out][now] += w;
                        }
                    }
            ways = next;  // viz: wheel
        }
        return ways[0][c][0] + ways[1][c][0];
    }

    static long countReadings(long low, long high, long k, int c) {
        return upto(high, k, c) - upto(low - 1, k, c);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        while (q-- > 0) {
            long low = in.nextLong(), high = in.nextLong(), k = in.nextLong();
            int c = in.nextInt();
            System.out.println(countReadings(low, high, k, c));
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
