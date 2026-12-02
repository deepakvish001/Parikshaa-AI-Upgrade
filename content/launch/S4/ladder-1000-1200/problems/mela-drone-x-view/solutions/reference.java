import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        int t = in.nextInt();
        while (t-- > 0) {
            int n = in.nextInt(), m = in.nextInt();
            long[][] a = new long[n][m];
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) a[i][j] = in.nextLong();
            // slash[i + j]: total of the "/" line through (i, j). back[i - j + m - 1]: total of the "\" line.
            long[] slash = new long[n + m - 1];
            long[] back = new long[n + m - 1];
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) {
                    slash[i + j] += a[i][j];
                    back[i - j + m - 1] += a[i][j];
                }
            long best = -1;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < m; j++) {
                    // The plot under the drone is on both lines, so it is added twice: take it off once.
                    long seen = slash[i + j] + back[i - j + m - 1] - a[i][j];
                    best = Math.max(best, seen);  // viz: cell
                }
            out.append(best).append('\n');
        }
        System.out.print(out);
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
