import java.io.*;
import java.util.*;

public class Main {
    // Kadane on 1 row of column totals: extend the run while its total is > 0, else start fresh.
    static long bestRun(long[] col) {
        long cur = 0, here = Long.MIN_VALUE;   // Long.MIN_VALUE: the run must take at least 1 column
        for (int j = 0; j < col.length; j++) {
            cur = (cur > 0) ? cur + col[j] : col[j];
            here = Math.max(here, cur);
        }
        return here;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] a = new long[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) a[i][j] = in.nextLong();
        long best = Long.MIN_VALUE;   // never start at 0: every block may lose money
        for (int top = 0; top < n; top++) {
            long[] col = new long[m];   // col[j] = a[top][j] + ... + a[bot][j]
            for (int bot = top; bot < n; bot++) {
                for (int j = 0; j < m; j++) col[j] += a[bot][j];   // add row bot to every column total
                long here = bestRun(col);   // viz: pair
                if (here > best) {
                    best = here;   // viz: better
                }
            }
        }
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
