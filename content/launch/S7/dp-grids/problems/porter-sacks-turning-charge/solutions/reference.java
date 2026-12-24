import java.io.*;
import java.util.*;

public class Main {
    // crowd[i][j] is the square in row i, column j. Return the smallest total cost.
    static long cheapestCarry(int[][] crowd, int turn) {
        int m = crowd[0].length;
        final long big = 1000000000000L;
        long[] down = new long[m], right = new long[m];
        Arrays.fill(down, big);
        Arrays.fill(right, big);
        for (int i = 0; i < crowd.length; i++) {
            for (int j = 0; j < m; j++) {
                long newDown = Math.min(down[j], right[j] + turn);
                long newRight = j > 0 ? Math.min(right[j - 1], down[j - 1] + turn) : big;
                if (i == 0 && j == 0) newDown = newRight = 0;
                down[j] = newDown + crowd[i][j]; right[j] = newRight + crowd[i][j];  // viz: square
            }
        }
        return Math.min(down[m - 1], right[m - 1]);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), turn = in.nextInt();
        int[][] crowd = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) crowd[i][j] = in.nextInt();
        System.out.println(cheapestCarry(crowd, turn));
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
