import java.io.*;
import java.util.*;

public class Main {
    static List<List<int[]>> graph;

    static boolean onTime(int n, long limit, int level) {
        long[] dist = new long[n + 1];
        Arrays.fill(dist, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        dist[1] = 0;
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (int[] edge : graph.get(u)) {
                int v = edge[0];
                long nd = d + edge[1];
                if (edge[2] <= level && (dist[v] == -1 || nd < dist[v])) {
                    dist[v] = nd;  // viz: relax
                    heap.add(new long[] {nd, v});
                }
            }
        }
        return dist[n] >= 0 && dist[n] <= limit;
    }

    // Each road is {u, v, time, toll}. Return the smallest toll level that arrives within limit, or -1.
    static int smallestPass(int n, long limit, int[][] roads) {
        graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        int[] tolls = new int[roads.length];
        for (int i = 0; i < roads.length; i++) {
            int[] r = roads[i];
            graph.get(r[0]).add(new int[] {r[1], r[2], r[3]});
            graph.get(r[1]).add(new int[] {r[0], r[2], r[3]});
            tolls[i] = r[3];
        }
        Arrays.sort(tolls);
        if (!onTime(n, limit, tolls[tolls.length - 1])) return -1;
        int low = 0, high = tolls.length - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (onTime(n, limit, tolls[mid])) high = mid;
            else low = mid + 1;
        }
        return tolls[low];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long limit = in.nextLong();
        int[][] roads = new int[m][4];
        for (int[] r : roads)
            for (int i = 0; i < 4; i++) r[i] = in.nextInt();
        System.out.println(smallestPass(n, limit, roads));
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
