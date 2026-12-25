import java.io.*;
import java.util.*;

public class Main {
    static long mostData(int k, long[][] g) {
        final long none = -1000000000000000000L;
        long[][] cur = new long[k + 1][3];
        for (long[] row : cur) java.util.Arrays.fill(row, none);
        cur[0][0] = 0;
        for (long[] hour : g) {
            long[][] later = new long[k + 1][3];
            for (int used = 0; used <= k; used++)
                for (int p = 0; p < 3; p++) {
                    long top = none;
                    for (int q = 0; q < 3; q++) {
                        int before = used - Math.abs(p - q);
                        if (before >= 0) top = Math.max(top, cur[before][q] + hour[p]);
                    }
                    later[used][p] = top;
                }
            cur = later;  // viz: hour
        }
        long best = none;
        for (long[] row : cur)
            for (long v : row) best = Math.max(best, v);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        long[][] g = new long[n][3];
        for (int i = 0; i < n; i++)
            for (int p = 0; p < 3; p++) g[i][p] = in.nextLong();
        System.out.println(mostData(k, g));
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
