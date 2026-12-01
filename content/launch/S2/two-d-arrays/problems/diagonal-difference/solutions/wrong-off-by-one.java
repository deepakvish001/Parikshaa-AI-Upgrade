import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the other diagonal uses g[i][n - i]. For i = 0 that is g[0][n], one box past the
    // end of row 0, so Java throws ArrayIndexOutOfBoundsException.
    static long diagonalDifference(int[][] g) {
        int n = g.length;
        long mainSum = 0;
        long otherSum = 0;
        for (int i = 0; i < n; i++) {
            mainSum += g[i][i];
            otherSum += g[i][n - i];
        }
        return Math.abs(mainSum - otherSum);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] g = new int[n][n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) g[r][c] = in.nextInt();
        System.out.println(diagonalDifference(g));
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
