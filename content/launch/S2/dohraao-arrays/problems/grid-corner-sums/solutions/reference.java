import java.io.*;
import java.util.*;

public class Main {
    // Add up the corner cells of the grid g, each corner cell once.
    static long cornerSum(long[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[] rows = (n == 1) ? new int[] {0} : new int[] {0, n - 1};
        int[] cols = (m == 1) ? new int[] {0} : new int[] {0, m - 1};
        long total = 0;
        for (int r : rows) {
            for (int c : cols) {
                total += g[r][c];  // viz: add
            }
        }
        return total;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int m = in.nextInt();
            long[][] g = new long[n][m];
            for (int r = 0; r < n; r++)
                for (int c = 0; c < m; c++) g[r][c] = in.nextLong();
            out.append(cornerSum(g)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
