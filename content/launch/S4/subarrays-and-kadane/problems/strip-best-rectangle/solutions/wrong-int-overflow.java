import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the column totals and the runs in int. A plot is worth up to 10^9, so 3 plots
    // already pass 2^31 - 1, the total wraps around and a wrong number is printed.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] a = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) a[i][j] = in.nextInt();
        int best = Integer.MIN_VALUE;
        for (int top = 0; top < n; top++) {
            int[] col = new int[m];
            for (int bot = top; bot < n; bot++) {
                int cur = 0;
                for (int j = 0; j < m; j++) {
                    col[j] += a[bot][j];
                    cur = (cur > 0) ? cur + col[j] : col[j];
                    best = Math.max(best, cur);
                }
            }
        }
        System.out.println(best);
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
}
