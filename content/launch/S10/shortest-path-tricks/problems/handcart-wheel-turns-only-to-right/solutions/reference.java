import java.io.*;
import java.util.*;

public class Main {
    // roads[i] is {u, v, len, a, b}. Return the fewest seconds, or -1.
    static long quickestCart(int n, int[][] roads) {
        if (n == 1) return 0;
        final int full = 360000;
        int ends = 2 * roads.length;
        List<List<int[]>> at = new ArrayList<>();
        for (int i = 0; i <= n; i++) at.add(new ArrayList<>());
        int[] where = new int[ends];
        for (int end = 0; end < ends; end++) {
            int[] r = roads[end / 2];
            int x = r[end % 2], side = r[3 + end % 2];
            where[end] = x;
            at.get(x).add(new int[] {side, 1, end});
            at.get(x).add(new int[] {(side + full / 2) % full, 0, ends + end});
        }
        int[] after = new int[2 * ends], turn = new int[2 * ends];
        for (List<int[]> ring : at) {
            ring.sort((p, q) -> p[0] != q[0] ? p[0] - q[0] : p[1] - q[1]);
            for (int i = 0; i < ring.size(); i++) {
                int[] here = ring.get(i), next = ring.get((i + 1) % ring.size());
                after[here[2]] = next[2];
                turn[here[2]] = (next[0] - here[0] + full) % full;
            }
        }
        long[] dist = new long[2 * ends];
        Arrays.fill(dist, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        for (int[] point : at.get(1)) {
            dist[point[2]] = 0;
            heap.add(new long[] {0, point[2]});
        }
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d > dist[x]) continue;
            if (x >= ends && where[x - ends] == n) return d;
            int y = after[x];
            if (d + turn[x] < dist[y]) {
                dist[y] = d + turn[x];
                heap.add(new long[] {dist[y], y});
            }
            if (x < ends) {
                long take = d + roads[x / 2][2];  // viz: road
                int z = ends + (x ^ 1);
                if (take < dist[z]) {
                    dist[z] = take;
                    heap.add(new long[] {take, z});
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
        System.out.println(quickestCart(n, roads));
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
