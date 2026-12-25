import java.io.*;
import java.util.*;

public class Main {
    static long[][] exact = new long[19][172];
    static long[][][] need = new long[82][19][82];

    static long below(long n) {
        String digits = Long.toString(n);
        int len = digits.length();
        long total = 0;
        for (int h = 1; h <= 81; h++) {
            int used = 0;
            boolean cut = false;
            long found = 0;
            for (int i = 0; i < len; i++) {
                int r = len - 1 - i;
                for (int d = 0; d < digits.charAt(i) - '0'; d++) {
                    int s = used + d;
                    if (cut || s == h) {
                        if (s <= 2 * h) found += exact[r][2 * h - s];
                    } else if (s < h) {
                        found += need[h][r][h - s];
                    }
                }
                used += digits.charAt(i) - '0';
                cut = cut || used == h;
                if (used > 2 * h || (used > h && !cut)) break;
            }
            if (found != 0) total += found;  // viz: half
        }
        return total;
    }

    // Return how many tickets in [lo, hi] are tearable.
    static long tearable(long lo, long hi) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
