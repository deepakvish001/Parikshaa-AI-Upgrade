import java.io.*;
import java.util.*;

public class Main {
    // Four bounds close in after each side. The last two sides of a ring run only if a row or a column is left.
    static int[] spiralOrder(int[][] g, int n, int m) {
        int[] order = new int[n * m];
        int k = 0;
        int top = 0, bottom = n - 1, left = 0, right = m - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; c++) order[k++] = g[top][c];
            top++;  // viz: top
            for (int r = top; r <= bottom; r++) order[k++] = g[r][right];
            right--;  // viz: right
            if (top <= bottom) {
                for (int c = right; c >= left; c--) order[k++] = g[bottom][c];
                bottom--;  // viz: bottom
            }
            if (left <= right) {
                for (int r = bottom; r >= top; r--) order[k++] = g[r][left];
                left++;  // viz: left
            }
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[] order = spiralOrder(g, n, m);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < order.length; k++) {
            if (k > 0) out.append(' ');
            out.append(order[k]);
        }
        System.out.println(out);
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
