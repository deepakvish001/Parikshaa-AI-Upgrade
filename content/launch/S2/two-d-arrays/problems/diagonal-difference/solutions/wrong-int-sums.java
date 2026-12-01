import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the sums are int. With values up to 10^9, a sum of a few cells passes 2^31 - 1
    // and wraps around to a wrong number; Java does this quietly, with no error.
    static long diagonalDifference(int[][] g) {
        int n = g.length;
        int mainSum = 0;
        int otherSum = 0;
        for (int i = 0; i < n; i++) {
            mainSum += g[i][i];
            otherSum += g[i][n - 1 - i];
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
