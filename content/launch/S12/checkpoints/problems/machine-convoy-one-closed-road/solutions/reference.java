import java.io.*;
import java.util.*;

public class Main {
    static int root(int[] jump, int x) {
        while (jump[x] != x) {
            jump[x] = jump[jump[x]];
            x = jump[x];
        }
        return x;
    }

    // Road i joins roads[i][0] and roads[i][1] and takes roads[i][2]. Return the guaranteed time, or -1.
    static long worstCaseTime(int n, int[][] roads) {
        final long INF = (long) 1e18;
        int m = roads.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++)
            for (int side = 0; side < 2; side++) {
                int e = 2 * i + side, from = roads[i][side];
                to[e] = roads[i][1 - side];
                next[e] = head[from];
                head[from] = e;
            }
        long[] dist = new long[n + 1], detour = new long[n + 1], value = new long[n + 1];
        Arrays.fill(dist, INF);
        Arrays.fill(detour, INF);
        Arrays.fill(value, INF);
        int[] up = new int[n + 1], used = new int[n + 1], depth = new int[n + 1], jump = new int[n + 1];
        Arrays.fill(used, -1);
        PriorityQueue<long[]> queue = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        dist[n] = 0;
        queue.add(new long[] {0, n});
        while (!queue.isEmpty()) {
            long[] top = queue.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d > dist[x]) continue;
            if (x != n) depth[x] = depth[up[x]] + 1;
            for (int e = head[x]; e >= 0; e = next[e]) {
                int y = to[e];
                long w = roads[e / 2][2];
                if (d + w < dist[y]) {
                    dist[y] = d + w;
                    up[y] = x;
                    used[y] = e / 2;
                    queue.add(new long[] {dist[y], y});
                }
            }
        }
        boolean[] inTree = new boolean[m];
        for (int x = 1; x <= n; x++)
            if (used[x] >= 0) inTree[used[x]] = true;
        List<long[]> outside = new ArrayList<>();
        for (int i = 0; i < m; i++)
            if (!inTree[i] && dist[roads[i][0]] < INF) outside.add(new long[] {dist[roads[i][0]] + roads[i][2] + dist[roads[i][1]], i});
        outside.sort((p, q) -> Long.compare(p[0], q[0]));
        for (int x = 0; x <= n; x++) jump[x] = x;
        for (long[] road : outside) {
            int i = (int) road[1];
            int a = root(jump, roads[i][0]), b = root(jump, roads[i][1]);
            while (a != b) {
                if (depth[a] < depth[b]) {
                    int swap = a;
                    a = b;
                    b = swap;
                }
                detour[a] = road[0] - dist[a];  // viz: detour
                jump[a] = up[a];
                a = root(jump, a);
            }
        }
        value[n] = 0;
        queue.add(new long[] {0, n});
        while (!queue.isEmpty()) {
            long[] top = queue.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d > value[x]) continue;
            for (int e = head[x]; e >= 0; e = next[e]) {
                int y = to[e];
                long cost = Math.max(detour[y], d + roads[e / 2][2]);
                if (cost < value[y]) {
                    value[y] = cost;  // viz: value
                    queue.add(new long[] {cost, y});
                }
            }
        }
        return value[1] < INF ? value[1] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        System.out.println(worstCaseTime(n, roads));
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
