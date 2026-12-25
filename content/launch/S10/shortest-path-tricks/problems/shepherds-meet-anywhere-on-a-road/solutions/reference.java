import java.io.*;
import java.util.*;

public class Main {
    // roads holds {u, v, len}, shepherds holds {s, r}. Return twice the minute, or -1.
    static long earliestMeeting(int n, int[][] roads, int[][] shepherds) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) {
            adj.get(r[0]).add(new int[] {r[1], r[2]});
            adj.get(r[1]).add(new int[] {r[0], r[2]});
        }
        long none = Long.MAX_VALUE / 4;
        int k = shepherds.length;
        long[][] at = new long[n + 1][k];
        for (long[] row : at) Arrays.fill(row, none);
        for (int i = 0; i < k; i++) {
            PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
            at[shepherds[i][0]][i] = shepherds[i][1];
            heap.add(new long[] {shepherds[i][1], shepherds[i][0]});
            while (!heap.isEmpty()) {
                long[] top = heap.poll();
                int u = (int) top[1];
                if (top[0] != at[u][i]) continue;
                for (int[] e : adj.get(u))
                    if (top[0] + e[1] < at[e[0]][i]) {
                        at[e[0]][i] = top[0] + e[1];
                        heap.add(new long[] {at[e[0]][i], e[0]});
                    }
            }
        }
        long best = none;
        for (int v = 1; v <= n; v++) {
            long worst = 0;
            for (long x : at[v]) worst = Math.max(worst, x);
            if (worst < none) best = Math.min(best, 2 * worst);
        }
        long[][] pairs = new long[k][2];
        for (int[] r : roads) {
            for (int i = 0; i < k; i++) {
                long a = at[r[0]][i], b = at[r[1]][i];
                int j = i;
                while (j > 0 && pairs[j - 1][0] < a) {
                    pairs[j][0] = pairs[j - 1][0];
                    pairs[j][1] = pairs[j - 1][1];
                    j--;
                }
                pairs[j][0] = a;
                pairs[j][1] = b;
            }
            if (pairs[0][0] >= none) continue;
            long behind = pairs[0][1];  // viz: road
            for (int i = 1; i < k; i++)
                if (pairs[i][1] > behind) {
                    best = Math.min(best, pairs[i][0] + behind + r[2]);
                    behind = pairs[i][1];
                }
        }
        return best == none ? -1 : best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        int[][] shepherds = new int[k][2];
        for (int[] s : shepherds) {
            s[0] = in.nextInt();
            s[1] = in.nextInt();
        }
        System.out.println(earliestMeeting(n, roads, shepherds));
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
