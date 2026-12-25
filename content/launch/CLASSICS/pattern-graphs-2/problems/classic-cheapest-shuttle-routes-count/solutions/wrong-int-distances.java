import java.io.*;
import java.util.*;

public class Main {
    // Each road is {u, v, t}. Return the number of fastest routes from 1 to n, mod 1000000007.
    static int countRoutes(int n, int[][] roads) {
        List<List<int[]>> near = new ArrayList<>();
        for (int x = 0; x <= n; x++) near.add(new ArrayList<>());
        for (int[] road : roads) {
            near.get(road[0]).add(new int[] {road[1], road[2]});
            near.get(road[1]).add(new int[] {road[0], road[2]});
        }
        long[] best = new long[n + 1];
        Arrays.fill(best, Long.MAX_VALUE);
        int[] ways = new int[n + 1];
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        best[1] = 0;
        ways[1] = 1;
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();  // viz: take
            int u = (int) top[1];
            long d = top[0];
            if (d > best[u]) continue;
            for (int[] road : near.get(u)) {
                int v = road[0];
                long total = (int) (d + road[1]);
                if (total < best[v]) {
                    best[v] = total;
                    ways[v] = ways[u];
                    heap.add(new long[] {total, v});
                } else if (total == best[v]) {
                    ways[v] = (ways[v] + ways[u]) % 1000000007;
                }
            }
        }
        return ways[n];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] road : roads)
            for (int i = 0; i < 3; i++) road[i] = in.nextInt();
        System.out.println(countRoutes(n, roads));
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
