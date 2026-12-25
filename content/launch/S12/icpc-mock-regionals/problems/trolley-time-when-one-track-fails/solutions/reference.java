import java.io.*;
import java.util.*;

public class Main {
    static class Tree {
        long[] dist;
        int[] parent, via, order;
        int count;
    }

    static Tree dijkstra(int source, int n, int[][] edges, java.util.List<java.util.List<int[]>> near) {
        Tree t = new Tree();
        t.dist = new long[n + 1];
        t.parent = new int[n + 1];
        t.via = new int[n + 1];
        t.order = new int[n + 1];
        java.util.Arrays.fill(t.dist, -1);
        java.util.PriorityQueue<long[]> heap = new java.util.PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.add(new long[] {0, source, 0, -1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int x = (int) top[1];
            if (t.dist[x] >= 0) continue;
            t.dist[x] = top[0];
            t.parent[x] = (int) top[2];
            t.via[x] = (int) top[3];
            t.order[t.count++] = x;  // viz: settle
            for (int[] step : near.get(x))
                if (t.dist[step[0]] < 0) heap.add(new long[] {top[0] + edges[step[1]][2], step[0], x, step[1]});
        }
        return t;
    }

    static long[] detourTimes(int n, int[][] edges) {
        int m = edges.length;
        java.util.List<java.util.List<int[]>> near = new java.util.ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new java.util.ArrayList<>());
        for (int i = 0; i < m; i++) {
            near.get(edges[i][0]).add(new int[] {edges[i][1], i});
            near.get(edges[i][1]).add(new int[] {edges[i][0], i});
        }
        long[] answer = new long[m];
        Tree a = dijkstra(1, n, edges, near);
        if (a.dist[n] < 0) {
            java.util.Arrays.fill(answer, -1);
            return answer;
        }
        Tree b = dijkstra(n, n, edges, near);
        int steps = 0;
        for (int x = n; x != 1; x = a.parent[x]) steps++;
        int[] path = new int[steps + 1];
        for (int x = n, i = steps; i >= 0; i--, x = a.parent[x]) path[i] = x;
        boolean[] onPath = new boolean[m];
        for (int i = 1; i <= steps; i++) onPath[a.via[path[i]]] = true;
        int[] from = new int[n + 1], to = new int[n + 1];
        java.util.Arrays.fill(from, -1);
        java.util.Arrays.fill(to, -1);
        for (int i = 0; i <= steps; i++) from[path[i]] = to[path[i]] = i;
        for (int i = 0; i < a.count; i++) {
            int x = a.order[i];
            if (from[x] < 0) from[x] = from[a.parent[x]];
        }
        for (int i = 0; i < b.count; i++) {
            int x = b.order[i];
            if (to[x] < 0) to[x] = to[b.parent[x]];
        }
        java.util.List<long[]> found = new java.util.ArrayList<>();
        for (int i = 0; i < m; i++) {
            int u = edges[i][0], v = edges[i][1], w = edges[i][2];
            if (onPath[i] || a.dist[u] < 0) continue;
            for (int turn = 0; turn < 2; turn++) {
                if (from[u] < to[v]) found.add(new long[] {a.dist[u] + w + b.dist[v], from[u], to[v]});
                int t = u;
                u = v;
                v = t;
            }
        }
        found.sort((x, y) -> Long.compare(x[0], y[0]));
        int[] nxt = new int[steps + 1];
        for (int i = 0; i <= steps; i++) nxt[i] = i;
        long[] best = new long[steps];
        java.util.Arrays.fill(best, -1);
        for (long[] c : found) {
            int i = (int) c[1];
            while (true) {
                while (nxt[i] != i) {
                    nxt[i] = nxt[nxt[i]];
                    i = nxt[i];
                }
                if (i >= (int) c[2]) break;
                best[i] = c[0];
                nxt[i] = i + 1;  // viz: fill
            }
        }
        java.util.Arrays.fill(answer, a.dist[n]);
        for (int i = 1; i <= steps; i++) answer[a.via[path[i]]] = best[i - 1];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] edges = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) edges[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : detourTimes(n, edges)) out.append(x).append(' ');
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
