import java.io.*;
import java.util.*;

public class Main {
    // t[0..n-1] are the stone times. Return the smallest total, or -1.
    static long cheapestCrossing(int n, long[] t) {
        final long INF = Long.MAX_VALUE / 4;
        long[][] best = new long[n + 2][4];
        for (long[] row : best) Arrays.fill(row, INF);
        best[0][0] = 0;
        long low = 0;
        for (int p = 1; p <= n + 1; p++) {
            long c = p <= n ? t[p - 1] : 0;
            if (c >= 0)
                for (int j = 1; j <= Math.min(3, p); j++)
                    for (int k = 0; k < 4; k++)
                        if (k != j) best[p][j] = Math.min(best[p][j], best[p - j][k] + c);
            low = Math.min(Math.min(best[p][0], best[p][1]), Math.min(best[p][2], best[p][3]));  // viz: stone
        }
        return low >= INF / 2 ? -1 : low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] t = new long[n];
        for (int i = 0; i < n; i++) t[i] = in.nextLong();
        System.out.println(cheapestCrossing(n, t));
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
