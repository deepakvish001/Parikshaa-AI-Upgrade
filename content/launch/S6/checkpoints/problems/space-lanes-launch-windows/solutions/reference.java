import java.io.*;
import java.util.*;

public class Main {
    // lanes[i] is {u, v, t, p}. Return the earliest minute on planet n, or -1.
    static long earliestArrival(int n, int[][] lanes) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] e : lanes) {
            adj.get(e[0]).add(new int[] {e[1], e[2], e[3]});
            adj.get(e[1]).add(new int[] {e[0], e[2], e[3]});
        }
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        boolean[] done = new boolean[n + 1];
        PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        best[1] = 0;
        pq.add(new long[] {0, 1});
        while (!pq.isEmpty()) {
            long[] top = pq.poll();
            long d = top[0];
            int x = (int) top[1];
            if (done[x]) continue;
            done[x] = true;  // viz: settle
            for (int[] e : adj.get(x)) {
                int y = e[0], t = e[1], p = e[2];
                long arrive = (d + p - 1) / p * p + t;
                if (best[y] < 0 || arrive < best[y]) {
                    best[y] = arrive;  // viz: better
                    pq.add(new long[] {arrive, y});
                }
            }
        }
        return best[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] lanes = new int[m][4];
        for (int[] e : lanes)
            for (int j = 0; j < 4; j++) e[j] = in.nextInt();
        System.out.println(earliestArrival(n, lanes));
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
