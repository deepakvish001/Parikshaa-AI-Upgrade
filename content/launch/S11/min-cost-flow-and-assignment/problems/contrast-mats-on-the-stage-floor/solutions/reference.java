import java.io.*;
import java.util.*;

public class Main {
static class Net {
    ArrayList<ArrayList<int[]>> g = new ArrayList<>();
    Net(int n) {
        for (int i = 0; i < n; i++) g.add(new ArrayList<>());
    }
    void add(int u, int v, int cap, int cost) {
        g.get(u).add(new int[] {v, cap, cost, g.get(v).size()});
        g.get(v).add(new int[] {u, 0, -cost, g.get(u).size() - 1});
    }
    long[] augment(int s, int t, long limit) {
        int n = g.size();
        long[] dist = new long[n];
        Arrays.fill(dist, (long) 1e18);
        int[][] back = new int[n][];
        boolean[] waiting = new boolean[n];
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(s);
        dist[s] = 0;
        while (!q.isEmpty()) {
            int u = q.poll();
            waiting[u] = false;
            for (int[] e : g.get(u)) {
                if (e[1] > 0 && dist[u] + e[2] < dist[e[0]]) {
                    dist[e[0]] = dist[u] + e[2];
                    back[e[0]] = e;
                    if (!waiting[e[0]]) { waiting[e[0]] = true; q.add(e[0]); }
                }
            }
        }
        if (dist[t] >= limit) return new long[] {0, 0};
        int push = 1000000000;
        for (int v = t; v != s; v = g.get(v).get(back[v][3])[0]) push = Math.min(push, back[v][1]);
        for (int v = t; v != s; v = g.get(v).get(back[v][3])[0]) {
            back[v][1] -= push;
            g.get(v).get(back[v][3])[1] += push;
        }
        return new long[] {push, dist[t]};
    }
}

    static long bestMats(int r, int c, int k, int[][] g) {
        int s = r * c, t = s + 1;
        Net net = new Net(r * c + 2);
        int[] dx = {-1, 1, 0, 0}, dy = {0, 0, -1, 1};
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) {
                int here = i * c + j;
                if ((i + j) % 2 == 1) { net.add(here, t, 1, 0); continue; }
                net.add(s, here, 1, 0);
                for (int d = 0; d < 4; d++) {
                    int x = i + dx[d], y = j + dy[d];
                    if (x >= 0 && x < r && y >= 0 && y < c) net.add(here, x * c + y, 1, -Math.abs(g[i][j] - g[x][y]));
                }
            }
        long total = 0;
        for (int mat = 1; mat <= k; mat++) {
            long[] step = net.augment(s, t, (long) 1e18);
            if (step[0] == 0) return -1;
            total -= step[1];  // viz: mat
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt(), c = in.nextInt(), k = in.nextInt();
        int[][] g = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) g[i][j] = in.nextInt();
        System.out.println(bestMats(r, c, k, g));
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
