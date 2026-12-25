import java.io.*;
import java.util.*;

public class Main {
    static int climb(int[] top, int x) {
        while (top[x] != x) {
            top[x] = top[top[x]];
            x = top[x];
        }
        return x;
    }

    // trails[i] = {u, v, w}. Return the safe time from camp 1 to camp n, or -1.
    static long safeTime(int n, int m, int[][] trails) {
        final long far = 1L << 60;
        List<List<int[]>> beside = new ArrayList<>();
        for (int v = 0; v <= n; v++) beside.add(new ArrayList<>());
        for (int i = 0; i < m; i++) {
            int[] t = trails[i];
            beside.get(t[0]).add(new int[] {t[1], t[2], i});
            beside.get(t[1]).add(new int[] {t[0], t[2], i});
        }
        long[] dist = new long[n + 1], detour = new long[n + 1], safe = new long[n + 1];
        Arrays.fill(dist, far);
        Arrays.fill(detour, far);
        Arrays.fill(safe, far);
        int[] parent = new int[n + 1], tree = new int[n + 1], top = new int[n + 1];
        Arrays.fill(tree, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        dist[n] = 0;
        heap.add(new long[] {0, n});
        while (!heap.isEmpty()) {
            long[] now = heap.poll();
            int v = (int) now[1];
            if (now[0] > dist[v]) continue;
            for (int[] e : beside.get(v)) {
                if (now[0] + e[1] < dist[e[0]]) {
                    dist[e[0]] = now[0] + e[1];
                    parent[e[0]] = v;
                    tree[e[0]] = e[2];
                    heap.add(new long[] {dist[e[0]], e[0]});
                }
            }
        }
        List<long[]> others = new ArrayList<>();
        for (int i = 0; i < m; i++) {
            int u = trails[i][0], v = trails[i][1];
            if (dist[u] < far && parent[u] != v && parent[v] != u) others.add(new long[] {dist[u] + dist[v] + trails[i][2], u, v});
        }
        others.sort((a, b) -> Long.compare(a[0], b[0]));
        for (int v = 0; v <= n; v++) top[v] = v;  // leads to the nearest camp above that has no detour yet
        detour[n] = 0;
        for (long[] o : others) {
            int u = climb(top, (int) o[1]), v = climb(top, (int) o[2]);
            while (u != v) {
                if (dist[u] < dist[v]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                detour[u] = o[0] - dist[u];  // viz: detour
                top[u] = parent[u];
                u = climb(top, u);
            }
        }
        boolean[] done = new boolean[n + 1];
        safe[n] = 0;
        heap.add(new long[] {0, n});
        while (!heap.isEmpty()) {
            long[] now = heap.poll();
            int v = (int) now[1];
            if (done[v]) continue;
            done[v] = true;
            if (v == 1) return now[0];
            for (int[] e : beside.get(v)) {
                long worst = Math.max(now[0] + e[1], detour[e[0]]);
                if (worst < safe[e[0]]) {
                    safe[e[0]] = worst;
                    heap.add(new long[] {worst, e[0]});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] trails = new int[m][];
        for (int i = 0; i < m; i++) trails[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        System.out.println(safeTime(n, m, trails));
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
