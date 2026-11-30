import java.io.*;
import java.util.*;

public class Main {
    // Return n numbers: box r holds the total of row r of the grid g.
    static int[] rowSums(int[][] g) {
        int n = g.length;
        int[] sums = new int[n];
        // TODO: your code here
        return sums;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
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
