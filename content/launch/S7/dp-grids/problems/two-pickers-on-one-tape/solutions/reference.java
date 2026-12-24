import java.io.*;
import java.util.*;

public class Main {
    // beans[i][j] is the number of beans in row i, column j. Return the best total, or -1.
    static int bestHarvest(int[][] beans, int low, int high) {
        int m = beans[0].length;
        if (low > m - 1) return -1;
        final int none = -1000000000;
        int[][] best = new int[m + 2][m + 2], next = new int[m + 2][m + 2];
        for (int[] r : best) Arrays.fill(r, none);
        for (int[] r : next) Arrays.fill(r, none);
        for (int a = 0; a < m; a++)
            for (int b = a + low; b < m && b - a <= high; b++) best[a + 1][b + 1] = beans[0][a] + beans[0][b];
        for (int i = 1; i < beans.length; i++) {
            for (int a = 0; a < m; a++) {
                for (int b = a + low; b < m && b - a <= high; b++) {
                    int top = none;
                    for (int x = 0; x <= 2; x++)
                        for (int y = 0; y <= 2; y++) top = Math.max(top, best[a + x][b + y]);
                    next[a + 1][b + 1] = top + beans[i][a] + beans[i][b];  // viz: pair
                }
            }
            int[][] swap = best;
            best = next;
            next = swap;
        }
        int answer = -1;
        for (int a = 0; a < m; a++)
            for (int b = a + low; b < m && b - a <= high; b++) answer = Math.max(answer, best[a + 1][b + 1]);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), low = in.nextInt(), high = in.nextInt();
        int[][] beans = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) beans[i][j] = in.nextInt();
        System.out.println(bestHarvest(beans, low, high));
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
