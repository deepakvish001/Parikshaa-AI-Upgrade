import java.io.*;
import java.util.*;

public class Main {
    static int[] rowSums(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[] sums = new int[n];
        for (int r = 0; r < n; r++) {
            int total = 0;
            for (int c = 0; c < m; c++) total += g[r][c];
            sums[r] = total;
        }
        return sums;
    }

    // Wrong: reads the two sizes in the wrong order (m first, then n). The numbers come in
    // the same order, so the grid is cut into m rows of n numbers. Right only when n == m.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int n = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[] sums = rowSums(g);
        StringBuilder out = new StringBuilder();
        for (int r = 0; r < n; r++) out.append(sums[r]).append('\n');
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
