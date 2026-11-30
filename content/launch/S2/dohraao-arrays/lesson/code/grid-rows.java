import java.io.*;
import java.util.*;

public class Main {
    // For a grid of marks: the row with the highest total, and the column with the lowest.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] g = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) g[r][c] = in.nextInt();
        int bestRow = 0;
        long bestRowSum = Long.MIN_VALUE;
        for (int r = 0; r < n; r++) {
            long s = 0;
            for (int c = 0; c < m; c++) s += g[r][c];
            if (s > bestRowSum) { bestRowSum = s; bestRow = r; }
        }
        int worstCol = 0;
        long worstColSum = Long.MAX_VALUE;
        for (int c = 0; c < m; c++) {
            long s = 0;
            for (int r = 0; r < n; r++) s += g[r][c];
            if (s < worstColSum) { worstColSum = s; worstCol = c; }
        }
        System.out.println("best row " + bestRow + " (" + bestRowSum + "), weakest column " + worstCol + " (" + worstColSum + ")");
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
