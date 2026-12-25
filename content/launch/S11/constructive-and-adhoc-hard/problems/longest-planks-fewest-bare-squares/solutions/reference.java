import java.io.*;
import java.util.*;

public class Main {
    static char[][] g;

    static void flat(int row, int left, int width) {
        for (int c = left; c < left + width; c++) g[row][c] = '-';
    }

    static void standing(int col, int top, int height) {
        for (int row = top; row < top + height; row++) g[row][col] = '|';
    }

    // Fill g, which holds n rows of m dots, with the drawing.
    static void layPlanks(int n, int m, int k) {
        int r = n % k, s = m % k;
        if (n < k) {
            for (int row = 0; row < n; row++) flat(row, 0, m - s);
        } else if (m < k) {
            for (int col = 0; col < m; col++) standing(col, 0, n - r);
        } else if (r == 0 || s == 0 || r + s <= k) {
            for (int col = 0; col < m; col++) standing(col, 0, n - r);  // viz: tall
            for (int row = n - r; row < n; row++) flat(row, 0, m - s);  // viz: wide
        } else {
            for (int i = 0; i < r; i++) {
                flat(i, 0, k);      // viz: top
                flat(k + i, s, k);  // viz: bottom
            }
            for (int j = 0; j < s; j++) {
                standing(k + j, 0, k);  // viz: right
                standing(j, r, k);      // viz: left
            }
            for (int col = 0; col < m; col++) standing(col, k + r, n - k - r);
            for (int row = 0; row < k + r; row++) flat(row, k + s, m - k - s);
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
            g = new char[n][m];
            for (char[] row : g) Arrays.fill(row, '.');
            layPlanks(n, m, k);
            for (char[] row : g) out.append(row).append('\n');
        }
        System.out.print(out);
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
