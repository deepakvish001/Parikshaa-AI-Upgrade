import java.io.*;
import java.util.*;

// Mistake: the top-left corner runs r < n - k and c < m - k (0-based). The last row of corners,
// r = n - k, and the last column, c = m - k, are never tried, so a square that touches the
// bottom or the right edge is missed. With k = n (or k = m) no square is tried at all.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        long[][] P = new long[n + 1][m + 1];
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++)
                P[i][j] = in.nextLong() + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];
        long best = Long.MIN_VALUE;
        int br = 1, bc = 1;
        for (int r = 0; r < n - k; r++) {
            for (int c = 0; c < m - k; c++) {
                long total = P[r + k][c + k] - P[r][c + k] - P[r + k][c] + P[r][c];
                if (total > best) {
                    best = total;
                    br = r + 1;
                    bc = c + 1;
                }
            }
        }
        System.out.println(best + " " + br + " " + bc);
    }
}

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
