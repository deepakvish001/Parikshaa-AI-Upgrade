import java.io.*;
import java.util.*;

public class Main {
    // Island i (2..n) has a bridge of length w[i] to island par[i] < i. Return the smallest total.
    static long leastWalk(int n, int m, int[] par, int[] w) {
        int need = 2 * m;
        long[][] best = new long[n + 1][];
        for (int i = 1; i <= n; i++) best[i] = new long[2];
        for (int child = n; child >= 2; child--) {
            int p = par[child];
            long[] below = best[child];
            long[] above = best[p];
            int size = Math.min(need + 1, above.length + below.length - 1);
            long[] merged = new long[size];
            Arrays.fill(merged, Long.MAX_VALUE);
            for (int a = 0; a < above.length && a < size; a++)
                for (int b = 0; b < below.length && a + b < size; b++) {
                    long total = above[a] + below[b] + ((b & 1) == 1 ? w[child] : 0);
                    if (total < merged[a + b]) merged[a + b] = total;
                }
            best[p] = merged;  // viz: join
            best[child] = null;
        }
        return best[1][need];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] par = new int[n + 1];
        int[] w = new int[n + 1];
        for (int i = 2; i <= n; i++) {
            par[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(leastWalk(n, m, par, w));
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
