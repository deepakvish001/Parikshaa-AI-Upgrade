import java.io.*;
import java.util.*;

public class Main {
    // Count the x in [l, r] for which adding k never carries more than c columns in a row.
    static long safeTickets(long l, long r, long k, int c) {
        return upto(r, k, c) - upto(l - 1, k, c);
    }

    static long upto(long top, long k, int c) {
        if (top < 0) return 0;
        int columns = Math.max(Long.toString(top).length(), Long.toString(k).length());
        long[] ways = new long[2 * c + 2];
        ways[1] = 1;
        long a = top, b = k;
        for (int i = 0; i < columns; i++) {
            long[] next = new long[2 * c + 2];
            for (int state = 0; state < 2 * c + 2; state++) {
                if (ways[state] == 0) continue;
                int run = state / 2, low = state % 2;
                for (int d = 0; d < 10; d++) {
                    int longer = d + b % 10 + (run > 0 ? 1 : 0) >= 10 ? run + 1 : 0;
                    if (longer > c) continue;
                    int fits = d < a % 10 || (d == a % 10 && low == 1) ? 1 : 0;
                    next[longer * 2 + fits] += ways[state];
                }
            }
            ways = next;  // viz: column
            a /= 10;
            b /= 10;
        }
        long total = 0;
        for (int run = 0; run <= c; run++) total += ways[run * 2 + 1];
        return total;  // viz: total
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long l = in.nextLong(), r = in.nextLong(), k = in.nextLong();
        int c = in.nextInt();
        System.out.println(safeTickets(l, r, k, c));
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
