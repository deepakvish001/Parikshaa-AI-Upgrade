import java.io.*;
import java.util.*;

public class Main {
    // each road is {u, v, w, g, r}
    static long earliestArrival(int n, int[][] roads) {
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        for (int[] e : roads) {
            if (e[2] > e[3]) continue;
            graph.get(e[0]).add(new int[] {e[1], e[2], e[3], e[3] + e[4]});
            graph.get(e[1]).add(new int[] {e[0], e[2], e[3], e[3] + e[4]});
        }
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        best[1] = 0;
        PriorityQueue<long[]> queue = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        queue.add(new long[] {0, 1});
        while (!queue.isEmpty()) {
            long[] top = queue.poll();
            long t = top[0];
            int u = (int) top[1];
            if (t > best[u]) continue;
            if (u == n) return t;
            for (int[] e : graph.get(u)) {
                int v = e[0], w = e[1], g = e[2], c = e[3];
                long p = t % c;
                long start = p + w <= g ? t : t + c - p;
                long arrive = start + w;  // viz: road
                if (best[v] < 0 || arrive < best[v]) {
                    best[v] = arrive;
                    queue.add(new long[] {arrive, v});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][5];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 5; j++) roads[i][j] = in.nextInt();
        System.out.println(earliestArrival(n, roads));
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
