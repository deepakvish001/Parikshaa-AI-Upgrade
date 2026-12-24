import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = Long.MAX_VALUE / 4;

    static long[][] joinTables(long[][] x, long[][] y) {
        int v = y.length;
        long[][] z = new long[x.length][v];
        for (int i = 0; i < x.length; i++) {
            Arrays.fill(z[i], NONE);
            for (int m = 0; m < v; m++) {
                if (x[i][m] == NONE) continue;
                for (int j = 0; j < v; j++)
                    if (y[m][j] != NONE) z[i][j] = Math.min(z[i][j], x[i][m] + y[m][j]);
            }
        }
        return z;
    }

    static long cheapestTaps(int v, int[][] buttons, int k) {
        long[][] step = new long[v][v];
        for (long[] row : step) Arrays.fill(row, NONE);
        for (int[] t : buttons) step[t[0] - 1][t[1] - 1] = Math.min(step[t[0] - 1][t[1] - 1], t[2]);
        long[][] reach = new long[1][v];
        Arrays.fill(reach[0], NONE);
        reach[0][0] = 0;
        while (k > 0) {
            if ((k & 1) == 1) reach = joinTables(reach, step);  // viz: use
            step = joinTables(step, step);  // viz: double
            k >>= 1;
        }
        return reach[0][v - 1] == NONE ? -1 : reach[0][v - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int v = in.nextInt(), e = in.nextInt(), k = in.nextInt();
        int[][] buttons = new int[e][3];
        for (int[] t : buttons)
            for (int j = 0; j < 3; j++) t[j] = in.nextInt();
        System.out.println(cheapestTaps(v, buttons, k));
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
