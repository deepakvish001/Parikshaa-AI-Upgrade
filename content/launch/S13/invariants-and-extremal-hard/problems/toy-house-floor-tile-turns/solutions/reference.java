import java.io.*;
import java.util.*;

public class Main {
    // now and want hold R strings, w has R-1 rows of C-1 costs. Return the smallest cost.
    static long cheapestTurns(int R, int C, String[] now, String[] want, int[][] w) {
        long total = 0;
        for (int i = 0; i + 1 < R; i++) {
            int gap = 0, sign = 1;
            for (int j = 0; j + 1 < C; j++) {
                if (now[i].charAt(j) == 'U') gap += sign;
                if (want[i].charAt(j) == 'U') gap -= sign;
                sign = -sign;
                total += (long) w[i][j] * Math.abs(gap);  // viz: block
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int R = in.nextInt(), C = in.nextInt();
        String[] now = new String[R], want = new String[R];
        for (int i = 0; i < R; i++) now[i] = in.next();
        for (int i = 0; i < R; i++) want[i] = in.next();
        int[][] w = new int[R - 1][C - 1];
        for (int[] row : w) for (int j = 0; j < C - 1; j++) row[j] = in.nextInt();
        System.out.println(cheapestTurns(R, C, now, want, w));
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
