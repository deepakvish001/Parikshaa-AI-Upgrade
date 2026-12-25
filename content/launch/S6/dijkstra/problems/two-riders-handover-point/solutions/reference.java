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

    // Each street is {u, v, minutes}. Return {minute, point}, or an empty array if impossible.
    static long[] handover(int n, int[][] streets, int a, int b, int c) {
        List<int[]>[] graph = emptyGraph(n + 1);
        for (int[] r : streets) {
            graph[r[0]].add(new int[] {r[1], r[2]});
            graph[r[1]].add(new int[] {r[0], r[2]});
        }
        long[] one = shortest(graph, a), two = shortest(graph, b), three = shortest(graph, c);
        long[] best = new long[0];
        for (int x = 1; x <= n; x++) {
            if (one[x] < 0 || two[x] < 0 || three[x] < 0) continue;
            long minute = Math.max(one[x], two[x]) + three[x];
            if (best.length == 0 || minute < best[0]) best = new long[] {minute, x};
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
        int[][] streets = new int[m][3];
        for (int[] r : streets)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        long[] answer = handover(n, streets, a, b, c);
        System.out.println(answer.length == 0 ? "-1" : answer[0] + " " + answer[1]);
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
