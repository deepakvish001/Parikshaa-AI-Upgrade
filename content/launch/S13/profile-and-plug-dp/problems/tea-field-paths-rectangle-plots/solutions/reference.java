import java.io.*;
import java.util.*;

public class Main {
    // Return the largest total value of the built pieces.
    static long bestPaths(int n, int m, long[][] side, long[][] below) {
        int size = 1 << (m - 1);
        long[] noLeft = new long[size], left = new long[size];
        for (int mask = 0; mask < size; mask++)
            for (int j = 0; j < m - 1; j++)
                if ((mask >> j & 1) == 1) noLeft[mask] += side[0][j];
        for (int i = 1; i < n; i++) {
            for (int mask = 0; mask < size; mask++) left[mask] = noLeft[mask] + below[i - 1][0];
            for (int j = 0; j < m - 1; j++) {
                long down = side[i][j], right = below[i - 1][j + 1];  // viz: corner
                int bit = 1 << j;
                for (int a = 0; a < size; a++) {
                    if ((a & bit) != 0) continue;
                    int b = a | bit;
                    long y = noLeft[b], p = left[a], q = left[b];
                    noLeft[b] = Math.max(y, q) + down;
                    left[b] = Math.max(Math.max(y, q), p) + down + right;
                    left[a] = Math.max(p, q) + right;
                }
            }
            for (int mask = 0; mask < size; mask++) noLeft[mask] = Math.max(noLeft[mask], left[mask]);
        }
        long best = Long.MIN_VALUE;
        for (long x : noLeft) best = Math.max(best, x);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[][] side = new long[n][m - 1], below = new long[n - 1][m];
        for (long[] row : side) for (int j = 0; j < row.length; j++) row[j] = in.nextLong();
        for (long[] row : below) for (int j = 0; j < row.length; j++) row[j] = in.nextLong();
        System.out.println(bestPaths(n, m, side, below));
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
