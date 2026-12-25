import java.io.*;
import java.util.*;

public class Main {
    // size[0..n-1] are the piece lengths. Return the least welding cost.
    static long leastWelding(int n, int m, int[] size) {
        long[] before = new long[n + 1];
        for (int i = 0; i < n; i++) before[i + 1] = before[i] + size[i];
        long[][] block = new long[n][n];
        int[][] cut = new int[n][n];
        for (int i = 0; i < n; i++) cut[i][i] = i;
        for (int i = n - 2; i >= 0; i--) {
            for (int j = i + 1; j < n; j++) {
                int low = cut[i][j - 1];
                int high = Math.min(cut[i + 1][j], j - 1);
                long best = Long.MAX_VALUE;
                int where = low;
                for (int k = low; k <= high; k++) {
                    long total = block[i][k] + block[k + 1][j];
                    if (total < best) {
                        best = total;
                        where = k;
                    }
                }
                block[i][j] = best + before[j + 1] - before[i];  // viz: block
                cut[i][j] = where;
            }
        }
        long[] old = new long[n + 1];
        for (int j = 1; j <= n; j++) old[j] = block[0][j - 1];
        int[] last = new int[n + 2];
        for (int t = 2; t <= m; t++) {
            long[] cur = new long[n + 1];
            int[] now = new int[n + 2];
            now[n + 1] = n - 1;
            for (int j = n; j >= t; j--) {
                int low = Math.max(last[j], t - 1);
                int high = Math.min(now[j + 1], j - 1);
                long best = Long.MAX_VALUE;
                int where = low;
                for (int i = low; i <= high; i++) {
                    long total = old[i] + block[i][j - 1];
                    if (total < best) {
                        best = total;
                        where = i;
                    }
                }
                cur[j] = best;
                now[j] = where;
            }
            old = cur;
            last = now;
        }
        return old[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] size = new int[n];
        for (int i = 0; i < n; i++) size[i] = in.nextInt();
        System.out.println(leastWelding(n, m, size));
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
