import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the column totals and the running total in int, because 1 cell fits in an int.
    // A running total over 5000 columns of 30 rows can pass 2^31 - 1 and wraps around, so the
    // lookups search for the wrong values.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long k = in.nextLong();
        int[][] g = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) g[i][j] = in.nextInt();
        long ans = 0;
        int[] col = new int[m];
        HashMap<Long, Integer> seen = new HashMap<>();
        for (int top = 0; top < n; top++) {
            Arrays.fill(col, 0);
            for (int bot = top; bot < n; bot++) {
                for (int c = 0; c < m; c++) col[c] += g[bot][c];
                seen.clear();
                seen.put(0L, 1);
                int pre = 0;
                for (int c = 0; c < m; c++) {
                    pre += col[c];
                    ans += seen.getOrDefault(pre - k, 0);
                    seen.merge((long) pre, 1, Integer::sum);
                }
            }
        }
        System.out.println(ans);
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
