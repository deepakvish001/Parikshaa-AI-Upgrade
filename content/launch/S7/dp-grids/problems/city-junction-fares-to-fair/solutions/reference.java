import java.io.*;
import java.util.*;

public class Main {
    static int cheapestTrip(int[][] east, int[][] south) {
        int n = east.length;
        int m = east[0].length + 1;
        int[] cost = new int[m];
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < m; c++) {
                int north = r > 0 ? cost[c] + south[r - 1][c] : 1000000000;
                int west = c > 0 ? cost[c - 1] + east[r][c - 1] : 1000000000;
                cost[c] = r + c > 0 ? Math.min(north, west) : 0;  // viz: junction
            }
        }
        return cost[m - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] east = new int[n][m - 1];
        int[][] south = new int[n - 1][m];
        for (int[] row : east)
            for (int i = 0; i < row.length; i++) row[i] = in.nextInt();
        for (int[] row : south)
            for (int i = 0; i < row.length; i++) row[i] = in.nextInt();
        System.out.println(cheapestTrip(east, south));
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
