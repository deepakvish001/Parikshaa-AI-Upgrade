import java.io.*;
import java.util.*;

public class Main {
    static int mostBridges(int n, List<List<int[]>> adj, long fee) {
        long[] cost = new long[n + 1];
        int[] used = new int[n + 1];
        Arrays.fill(cost, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(b[1], a[1]));
        cost[1] = 0;
        heap.add(new long[] {0, 0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int u = (int) top[2];
            if (top[0] != cost[u] || top[1] != used[u]) continue;
            if (u == n) return used[u];
            for (int[] e : adj.get(u)) {
                long c = top[0] + e[1] + fee * e[2];
                int w = used[u] + e[2];
                if (c < cost[e[0]] || (c == cost[e[0]] && w > used[e[0]])) {
                    cost[e[0]] = c;
                    used[e[0]] = w;
                    heap.add(new long[] {c, w, e[0]});
                }
            }
        }
        return n + 1;
    }

    // roads holds {u, v, len, wood}. Return the smallest fee, or -1.
    static long smallestFee(int n, int[][] roads, int limit) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        long low = 0, high = 1;
        for (int[] r : roads) {
            adj.get(r[0]).add(new int[] {r[1], r[2], r[3]});
            adj.get(r[1]).add(new int[] {r[0], r[2], r[3]});
            high += r[2];
        }
        if (mostBridges(n, adj, high) > limit) return -1;
        while (low < high) {
            long mid = (low + high) / 2;
            int count = mostBridges(n, adj, mid);  // viz: try
            if (count <= limit) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), limit = in.nextInt();
        int[][] roads = new int[m][4];
        for (int[] r : roads)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        System.out.println(smallestFee(n, roads, limit));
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
