import java.io.*;
import java.util.*;

public class Main {
    // mainSum walks g[i][i]; otherSum walks g[i][n - 1 - i]. The sums need 64 bits (long).
    static long diagonalDifference(int[][] g) {
        int n = g.length;
        long mainSum = 0;
        long otherSum = 0;
        for (int i = 0; i < n; i++) {
            mainSum += g[i][i];  // viz: main
            otherSum += g[i][n - 1 - i];  // viz: other
        }
        return Math.abs(mainSum - otherSum);  // viz: answer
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
