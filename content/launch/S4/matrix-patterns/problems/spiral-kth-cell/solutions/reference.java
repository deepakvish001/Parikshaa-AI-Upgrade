import java.io.*;
import java.util.*;

public class Main {
    static int n, m;
    static int[][] g;

    static int walk(long k) {
        // The 4 boundaries of the part of the field that is not visited yet (0-based, inclusive).
        int top = 0, bottom = n - 1, left = 0, right = m - 1;
        long seen = 0;  // cells visited so far
        while (top <= bottom && left <= right) {
            for (int j = left; j <= right; j++) {  // top row, left to right
                seen++;
                if (seen == k)
                    return g[top][j];  // viz: found
            }
            top++;  // viz: top
            for (int i = top; i <= bottom; i++) {  // right column, top to bottom
                seen++;
                if (seen == k)
                    return g[i][right];  // viz: found
            }
            right--;  // viz: right
            if (top <= bottom) {  // a bottom row is still left (not the row we just walked)
                for (int j = right; j >= left; j--) {  // bottom row, right to left
                    seen++;
                    if (seen == k)
                        return g[bottom][j];  // viz: found
                }
                bottom--;  // viz: bottom
            }
            if (left <= right) {  // a left column is still left (not the column we just walked)
                for (int i = bottom; i >= top; i--) {  // left column, bottom to top
                    seen++;
                    if (seen == k)
                        return g[i][left];  // viz: found
                }
                left++;  // viz: left
            }
        }
        return -1;  // the field has fewer than k cells
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        n = in.nextInt();
        m = in.nextInt();
        long k = in.nextLong();
        g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        System.out.println(walk(k));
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
