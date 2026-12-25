import java.io.*;
import java.util.*;

public class Main {
    // Each road is {u, v, km}. Return the warehouse of towns 1..n (0 if none).
    static int[] servingWarehouse(int n, int[] warehouses, int[][] roads) {
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        for (int[] r : roads) {
            graph.get(r[0]).add(new int[] {r[1], r[2]});
            graph.get(r[1]).add(new int[] {r[0], r[2]});
        }
        long[] dist = new long[n + 1];
        Arrays.fill(dist, -1);
        int[] owner = new int[n + 1];
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        for (int s : warehouses) {
            dist[s] = 0;
            owner[s] = s;
            heap.add(new long[] {0, s});
        }
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (int[] edge : graph.get(u)) {
                int v = edge[0];
                long nd = d + edge[1];
                if (dist[v] == -1 || nd < dist[v]) {
                    dist[v] = nd; owner[v] = owner[u];  // viz: nearer
                    heap.add(new long[] {nd, v});
                } else if (nd == dist[v] && owner[u] < owner[v]) {
                    owner[v] = owner[u];  // viz: tie
                }
            }
        }
        return Arrays.copyOfRange(owner, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] warehouses = new int[k];
        for (int i = 0; i < k; i++) warehouses[i] = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : servingWarehouse(n, warehouses, roads)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
