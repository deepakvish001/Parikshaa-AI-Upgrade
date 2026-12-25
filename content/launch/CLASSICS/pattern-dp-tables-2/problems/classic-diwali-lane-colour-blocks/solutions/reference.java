import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest cost for exactly t blocks, or -1.
    static long minCost(int t, int[] colour, long[][] cost) {
        int n = colour.length, m = cost[0].length;
        long none = 1000000000L;
        long[][] best = new long[t + 1][m];
        for (long[] row : best) Arrays.fill(row, none);
        for (int i = 0; i < n; i++) {
            long[][] after = new long[t + 1][m];
            for (long[] row : after) Arrays.fill(row, none);
            for (int g = 1; g <= t; g++) {
                long top = none, second = none;
                int where = -1;
                for (int c = 0; c < m; c++) {
                    long v = best[g - 1][c];
                    if (v < top) {
                        second = top;
                        top = v;
                        where = c;
                    } else if (v < second) {
                        second = v;
                    }
                }
                for (int c = 0; c < m; c++) {
                    if (colour[i] != 0 && colour[i] != c + 1) continue;
                    long price = colour[i] != 0 ? 0 : cost[i][c];
                    long fresh = c == where ? second : top;
                    if (i == 0) fresh = g == 1 ? 0 : none;
                    after[g][c] = Math.min(none, Math.min(best[g][c], fresh) + price);
                }
            }
            best = after;  // viz: house
        }
        long answer = none;
        for (long v : best[t]) answer = Math.min(answer, v);
        return answer >= none ? -1 : answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int t = in.nextInt();
        int[] colour = new int[n];
        for (int i = 0; i < n; i++) colour[i] = in.nextInt();
        long[][] cost = new long[n][m];
        for (int i = 0; i < n; i++)
            for (int c = 0; c < m; c++) cost[i][c] = in.nextLong();
        System.out.println(minCost(t, colour, cost));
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
