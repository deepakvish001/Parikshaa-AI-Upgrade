import java.io.*;
import java.util.*;

public class Main {
    static long[] shortest(List<int[]>[] graph, int source) {
        long[] dist = new long[graph.length];
        Arrays.fill(dist, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        dist[source] = 0;
        heap.add(new long[] {0, source});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (int[] edge : graph[u]) {
                int v = edge[0];
                long nd = d + edge[1];
                if (dist[v] == -1 || nd < dist[v]) {
                    dist[v] = nd;  // viz: relax
                    heap.add(new long[] {nd, v});
                }
            }
        }
        return dist;
    }

    @SuppressWarnings("unchecked")
    static List<int[]>[] emptyGraph(int size) {
        List<int[]>[] graph = new List[size];
        for (int i = 0; i < size; i++) graph[i] = new ArrayList<>();
        return graph;
    }

    // Each lane is {u, v, minutes}, one way from u to v. limit is T.
    static int ordersInTime(int n, int[][] lanes, int[] orders, int limit) {
        List<int[]>[] graph = emptyGraph(n + 1);
        for (int[] r : lanes) graph[r[0]].add(new int[] {r[1], r[2]});
        long[] dist = shortest(graph, 1);
        int total = 0;
        for (int p : orders)
            if (dist[p] >= 0 && dist[p] <= limit) total++;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), limit = in.nextInt();
        int[][] lanes = new int[m][3];
        for (int[] r : lanes)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        int[] orders = new int[k];
        for (int i = 0; i < k; i++) orders[i] = in.nextInt();
        System.out.println(ordersInTime(n, lanes, orders, limit));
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
