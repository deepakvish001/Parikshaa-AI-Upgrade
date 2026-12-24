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

    // Highways are {u, v, toll}, lanes are {a, b, c}. Return the least net cost, or null.
    static Long cashbackTrip(int n, int[][] highways, int[][] lanes) {
        List<int[]>[] graph = emptyGraph(n + 1);
        List<int[]>[] back = emptyGraph(n + 1);
        for (int[] r : highways) {
            graph[r[0]].add(new int[] {r[1], r[2]});
            back[r[1]].add(new int[] {r[0], r[2]});
        }
        long[] start = shortest(graph, 1);
        long[] finish = shortest(back, n);
        Long best = null;
        if (start[n] >= 0) best = start[n];
        for (int[] r : lanes) {
            if (start[r[0]] < 0 || finish[r[1]] < 0) continue;
            long cost = start[r[0]] - r[2] + finish[r[1]];
            if (best == null || cost < best) best = cost;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] highways = new int[m][3], lanes = new int[q][3];
        for (int[] r : highways)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        for (int[] r : lanes)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        Long answer = cashbackTrip(n, highways, lanes);
        System.out.println(answer == null ? "IMPOSSIBLE" : answer.toString());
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
