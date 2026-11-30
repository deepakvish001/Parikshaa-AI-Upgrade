import java.io.*;
import java.util.*;

public class Main {
    // g has n rows and m columns. Return a NEW grid with m rows and n columns:
    // g turned 90 degrees to the right (clockwise).
    static int[][] rotateClockwise(int[][] g) {
        int n = g.length;
        int m = g[0].length;
        int[][] res = new int[m][n];
        // TODO: your code here
        return res;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int[][] res = rotateClockwise(g);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < res.length; i++) {
            for (int j = 0; j < res[i].length; j++) {
                if (j > 0) out.append(' ');
                out.append(res[i][j]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads input fast. You only call in.nextInt() / in.nextLong().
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
