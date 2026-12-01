import java.io.*;
import java.util.*;

// Mistake: keeps each ring total in an int. A ring of trees that yield up to 10^9 passes 2^31 - 1
// after just 3 trees, and the int silently wraps around to a wrong (often negative) total.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] a = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) a[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        int top = 0, bottom = n - 1, left = 0, right = m - 1;
        while (top <= bottom && left <= right) {
            int s = 0;
            for (int j = left; j <= right; j++) s += a[top][j];
            for (int i = top + 1; i <= bottom; i++) s += a[i][right];
            if (top < bottom)
                for (int j = right - 1; j >= left; j--) s += a[bottom][j];
            if (left < right)
                for (int i = bottom - 1; i > top; i--) s += a[i][left];
            out.append(s).append('\n');
            top++; bottom--; left++; right--;
        }
        System.out.print(out);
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
