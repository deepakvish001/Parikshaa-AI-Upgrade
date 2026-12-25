import java.io.*;
import java.util.*;

public class Main {
    static int n, m;
    static int[] bend;
    static int[][] cost;
    // best cost up to a hole; the same when the cable may still slide along the panel
    static long[][] exact, eased;
    static long best;

    // the best ring through height start of panel 0; in panel i it stays in low[i]..high[i]
    static long lap(int start, int[] low, int[] high, int[] path) {
        int a = start, b = start;
        for (int i = 0; i < n; i++) {
            long[] now = exact[i], soft = eased[i];
            int[] row = cost[i];
            if (i == 0) now[start] = row[start];
            else {
                long[] before = eased[i - 1];
                long w = bend[i - 1];
                for (int x = low[i]; x <= high[i]; x++) {
                    int y = Math.min(Math.max(x, a), b);
                    now[x] = row[x] + before[y] + w * Math.abs(x - y);
                }
                a = low[i];
                b = high[i];
            }
            long w = bend[i];
            soft[a] = now[a];
            for (int x = a + 1; x <= b; x++) soft[x] = Math.min(now[x], soft[x - 1] + w);
            for (int x = b - 1; x >= a; x--) soft[x] = Math.min(soft[x], soft[x + 1] + w);
        }
        long total = 0;
        int x = start;
        path[0] = start;
        for (int i = n - 1; i > 0; i--) {
            long[] now = exact[i], soft = eased[i];
            long w = bend[i];
            int y = Math.min(Math.max(x, low[i]), high[i]);
            if (i == n - 1) total = soft[y] + w * Math.abs(x - y);
            while (soft[y] != now[y]) {
                if (y > low[i] && soft[y - 1] + w == soft[y]) y--;
                else y++;
            }
            path[i] = x = y;
        }
        return total;
    }

    static void solve(int left, int right, int[] low, int[] high) {
        if (left > right) return;
        int start = (left + right) / 2;
        int[] path = new int[n];
        long price = lap(start, low, high, path);  // viz: lap
        best = Math.min(best, price);
        solve(left, start - 1, low, path);
        solve(start + 1, right, path, high);
    }

    // bends[i] is the seam after panel i, costs[i][h] a hole, both from 0. Return the smallest total.
    static long cheapestRing(int panels, int heights, int[] bends, int[][] costs) {
        n = panels;
        m = heights;
        bend = bends;
        cost = costs;
        exact = new long[n][m];
        eased = new long[n][m];
        best = Long.MAX_VALUE;
        int[] top = new int[n];
        Arrays.fill(top, m - 1);
        solve(0, m - 1, new int[n], top);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int panels = in.nextInt(), heights = in.nextInt();
        int[] bends = new int[panels];
        for (int i = 0; i < panels; i++) bends[i] = in.nextInt();
        int[][] costs = new int[panels][heights];
        for (int[] row : costs) for (int h = 0; h < heights; h++) row[h] = in.nextInt();
        System.out.println(cheapestRing(panels, heights, bends, costs));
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
