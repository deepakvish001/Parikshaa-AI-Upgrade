import java.io.*;
import java.util.*;

public class Main {
    static int clearViews(int[][] height) {
        int m = height[0].length, total = 0;
        int[] tallest = new int[m];
        for (int[] row : height) {
            for (int c = 0; c < m; c++) {
                int front = tallest[c];
                if (c > 0) front = Math.max(front, tallest[c - 1]);
                if (c + 1 < m) front = Math.max(front, tallest[c + 1]);
                if (row[c] > front) total++;  // viz: see
            }
            for (int c = 0; c < m; c++) tallest[c] = Math.max(tallest[c], row[c]);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] height = new int[n][m];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < m; c++) height[r][c] = in.nextInt();
        System.out.println(clearViews(height));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
