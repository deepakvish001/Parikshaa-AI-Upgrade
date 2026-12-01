import java.io.*;
import java.util.*;

// Mistake: the transpose loop runs j from 0, so every pair (i, j) is swapped twice, once as
// (i, j) and once as (j, i), and the grid is back where it started. Only the row reversal is
// left, which flips the pattern upside down instead of turning it.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] a = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) a[i][j] = in.nextInt();
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) {
                int t = a[i][j]; a[i][j] = a[j][i]; a[j][i] = t;
            }
        for (int top = 0, bot = n - 1; top < bot; top++, bot--) {
            int[] r = a[top]; a[top] = a[bot]; a[bot] = r;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (j > 0) out.append(' ');
                out.append(a[i][j]);
            }
            out.append('\n');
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
