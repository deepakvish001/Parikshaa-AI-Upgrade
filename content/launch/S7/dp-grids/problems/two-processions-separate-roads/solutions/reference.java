import java.io.*;
import java.util.*;

public class Main {
    // boxes[i][j] is the money at the crossing in row i, column j. Return the best total.
    static int bestDonations(int[][] boxes) {
        int n = boxes.length, m = boxes[0].length;
        final int none = -1000000000;
        int[][] best = new int[n + 1][n + 1], next = new int[n + 1][n + 1];
        for (int[] r : best) Arrays.fill(r, none);
        best[1][1] = boxes[0][0];
        for (int step = 1; step < n + m - 2; step++) {
            for (int[] r : next) Arrays.fill(r, none);
            int first = Math.max(0, step - m + 1), last = Math.min(n - 1, step);
            for (int a = first; a <= last; a++) {
                for (int b = a + 1; b <= last; b++) {
                    int top = step == 1 ? best[1][1]
                            : Math.max(Math.max(best[a + 1][b + 1], best[a][b + 1]), Math.max(best[a + 1][b], best[a][b]));
                    next[a + 1][b + 1] = top + boxes[a][step - a] + boxes[b][step - b];  // viz: pair
                }
            }
            int[][] swap = best;
            best = next;
            next = swap;
        }
        int top = none;
        for (int[] row : best)
            for (int v : row) top = Math.max(top, v);
        return top + boxes[n - 1][m - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] boxes = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) boxes[i][j] = in.nextInt();
        System.out.println(bestDonations(boxes));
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
