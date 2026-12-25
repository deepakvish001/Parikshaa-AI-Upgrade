import java.io.*;
import java.util.*;

public class Main {
    static long leastClimb(int[][] h) {
        int r = h.length, c = h[0].length;
        long[] cost = new long[c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                if (i == 0 && j == 0) continue;
                long above = i > 0 ? cost[j] + Math.max(0, h[i][j] - h[i - 1][j]) : Long.MAX_VALUE;
                long left = j > 0 ? cost[j - 1] + Math.max(0, h[i][j] - h[i][j - 1]) : Long.MAX_VALUE;
                cost[j] = Math.min(above, left);  // viz: cell
            }
        }
        return cost[c - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt();
        int[][] h = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) h[i][j] = in.nextInt();
        System.out.println(leastClimb(h));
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
