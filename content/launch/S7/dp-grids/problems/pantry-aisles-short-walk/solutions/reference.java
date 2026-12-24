import java.io.*;
import java.util.*;

public class Main {
    // shelves[i][j] is the value on shelf i of aisle j. Return the largest total.
    static long bestGather(int[][] shelves, int k) {
        int n = shelves.length, m = shelves[0].length;
        final long low = -1000000000000000L;
        long[] best = new long[n], run = new long[n + 1], key = new long[n], next = new long[n];
        int[] window = new int[n];
        Arrays.fill(best, low);
        best[0] = 0;
        for (int j = 0; j < m; j++) {
            for (int i = 0; i < n; i++) run[i + 1] = run[i] + shelves[i][j];
            Arrays.fill(next, low);
            for (int down = 0; down < 2; down++) {
                for (int i = 0; i < n; i++) key[i] = down == 1 ? best[i] - run[i] : best[i] + run[i + 1];
                int head = 0, tail = 0;
                for (int step = 0; step < n; step++) {
                    int leave = down == 1 ? step : n - 1 - step;
                    while (tail > head && key[window[tail - 1]] <= key[leave]) tail--;
                    window[tail++] = leave;
                    if (Math.abs(leave - window[head]) > k) head++;
                    long value = key[window[head]] + (down == 1 ? run[leave + 1] : -run[leave]);
                    if (value > next[leave]) next[leave] = value;  // viz: leave
                }
            }
            long[] swap = best;
            best = next;
            next = swap;
        }
        return best[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] shelves = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) shelves[i][j] = in.nextInt();
        System.out.println(bestGather(shelves, k));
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
