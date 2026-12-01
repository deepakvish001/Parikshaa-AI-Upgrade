import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] a = new long[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) a[i][j] = in.nextLong();
        StringBuilder out = new StringBuilder();
        int top = 0, bottom = n - 1, left = 0, right = m - 1;
        while (top <= bottom && left <= right) {
            // A ring total can reach about 2.4 * 10^12, so long.
            long s = 0;
            for (int j = left; j <= right; j++) s += a[top][j];  // viz: top
            for (int i = top + 1; i <= bottom; i++) s += a[i][right];  // viz: right
            if (top < bottom) {  // a second row exists: add the bottom row, without its right corner
                for (int j = right - 1; j >= left; j--) s += a[bottom][j];  // viz: bottom
            }
            if (left < right) {  // a second column exists: add the left column, without both corners
                for (int i = bottom - 1; i > top; i--) s += a[i][left];  // viz: left
            }
            out.append(s).append('\n');  // viz: ring
            top++; bottom--; left++; right--;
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
