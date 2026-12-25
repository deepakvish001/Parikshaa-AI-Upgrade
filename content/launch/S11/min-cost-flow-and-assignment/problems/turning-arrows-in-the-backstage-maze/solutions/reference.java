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

    static long cheapestFlips(int n, int m, int[] u, int[] v, int[] w) {
        int[] diff = new int[n + 1];
        for (int i = 0; i < m; i++) {
            diff[u[i]]++;
            diff[v[i]]--;  // viz: count
        }
        for (int x : diff)
            if (x % 2 != 0) return -1;
        int s = 0, t = n + 1;
        Net net = new Net(n + 2);
        for (int i = 0; i < m; i++) net.add(u[i], v[i], 1, w[i]);
        for (int x = 1; x <= n; x++) {
            if (diff[x] > 0) net.add(s, x, diff[x] / 2, 0);
            else if (diff[x] < 0) net.add(x, t, -diff[x] / 2, 0);
        }
        long total = 0;
        while (true) {
            long[] step = net.augment(s, t, (long) 1e18);
            if (step[0] == 0) return total;
            total += step[0] * step[1];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        System.out.println(cheapestFlips(n, m, u, v, w));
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
