import java.io.*;
import java.util.*;

public class Main {
    // t[p][i]: minutes of member p for lot i+1. Return the smallest total, or -1.
    static long cheapestShifts(int[][] t, int k, int h) {
        int n = t[0].length;
        long big = 1000000000000000L;
        if (k > n) return -1;
        long[][] total = new long[3][n + 1];
        long[][] end = new long[3][n + 1];
        for (int p = 0; p < 3; p++) {
            Arrays.fill(end[p], big);
            for (int i = 0; i < n; i++) total[p][i + 1] = total[p][i] + t[p][i];
        }
        for (int i = k; i <= n; i++) {
            int j = i - k;
            for (int p = 0; p < 3; p++) {
                long fresh = total[p][i] - total[p][j];
                if (j > 0) fresh += h + Math.min(end[(p + 1) % 3][j], end[(p + 2) % 3][j]);
                end[p][i] = Math.min(end[p][i - 1] + t[p][i - 1], fresh);  // viz: shift
            }
        }
        long best = Math.min(end[0][n], Math.min(end[1][n], end[2][n]));
        return best < big ? best : -1;  // viz: done
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), h = in.nextInt();
        int[][] t = new int[3][n];
        for (int p = 0; p < 3; p++)
            for (int i = 0; i < n; i++) t[p][i] = in.nextInt();
        System.out.println(cheapestShifts(t, k, h));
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
