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

    // Each road is {u, v, length, upkeep}. Return the least total upkeep.
    static long cheapestUpkeep(int n, int[][] roads) {
        List<int[]>[] graph = emptyGraph(n + 1);
        for (int[] r : roads) {
            graph[r[0]].add(new int[] {r[1], r[2]});
            graph[r[1]].add(new int[] {r[0], r[2]});
        }
        long[] dist = shortest(graph, 1);
        int[] keep = new int[n + 1];
        Arrays.fill(keep, -1);
        for (int[] r : roads) {
            for (int side = 0; side < 2; side++) {
                int u = r[side], v = r[1 - side], w = r[2], c = r[3];
                if (dist[u] + w == dist[v] && (keep[v] == -1 || c < keep[v])) {
                    keep[v] = c;  // viz: keep
                }
            }
        }
        long total = 0;
        for (int v = 2; v <= n; v++) total += keep[v];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][4];
        for (int[] r : roads)
            for (int i = 0; i < 4; i++) r[i] = in.nextInt();
        System.out.println(cheapestUpkeep(n, roads));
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
