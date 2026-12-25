import java.io.*;
import java.util.*;

public class Main {
    // x and y are the tank coordinates in slope order. Return the least pipe.
    static long leastPipe(int n, int[] x, int[] y) {
        long[][] cost = new long[n][n];
        int[][] cut = new int[n][n];
        for (int i = 0; i < n; i++) cut[i][i] = i;
        for (int i = n - 2; i >= 0; i--) {
            for (int j = i + 1; j < n; j++) {
                int low = cut[i][j - 1];
                int high = Math.min(cut[i + 1][j], j - 1);
                long best = Long.MAX_VALUE;
                int where = low;
                for (int k = low; k <= high; k++) {
                    long total = cost[i][k] + cost[k + 1][j] + (x[k + 1] - x[i]) + (y[k] - y[j]);
                    if (total < best) {
                        best = total;
                        where = k;
                    }
                }
                cost[i][j] = best;  // viz: block
                cut[i][j] = where;
            }
        }
        return cost[0][n - 1] + x[0] + y[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] x = new int[n];
        int[] y = new int[n];
        for (int i = 0; i < n; i++) {
            x[i] = in.nextInt();
            y[i] = in.nextInt();
        }
        System.out.println(leastPipe(n, x, y));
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
