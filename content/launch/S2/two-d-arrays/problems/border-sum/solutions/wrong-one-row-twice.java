import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds the top row and then the bottom row without asking whether they are the same
    // row. When n == 1 the only row is added twice. (The middle rows and m == 1 are handled.)
    static long borderSum(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        long total = 0;
        for (int c = 0; c < m; c++) total += g[0][c];
        for (int c = 0; c < m; c++) total += g[n - 1][c];
        for (int r = 1; r < n - 1; r++) {
            total += g[r][0];
            if (m > 1) total += g[r][m - 1];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        System.out.println(borderSum(g));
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
