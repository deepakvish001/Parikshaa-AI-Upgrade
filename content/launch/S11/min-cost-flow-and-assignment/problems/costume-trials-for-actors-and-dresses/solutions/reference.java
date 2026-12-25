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

    static long cheapestTrials(int n, int m, int[] a, int[] b, int[][] w) {
        for (int x : a)
            if (x > m) return -1;
        for (int x : b)
            if (x > n) return -1;
        final int bonus = 1000000;
        int s = n + m, t = s + 1;
        Net net = new Net(n + m + 2);
        long total = 0;
        for (int i = 0; i < n; i++) {
            net.add(s, i, a[i], -bonus);
            net.add(s, i, m - a[i], 0);
            total += (long) bonus * a[i];
            for (int j = 0; j < m; j++) net.add(i, n + j, 1, w[i][j]);
        }
        for (int j = 0; j < m; j++) {
            net.add(n + j, t, b[j], -bonus);
            net.add(n + j, t, n - b[j], 0);
            total += (long) bonus * b[j];
        }
        while (true) {
            long[] step = net.augment(s, t, 0);
            if (step[0] == 0) return total;
            total += step[0] * step[1];  // viz: path
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] a = new int[n], b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        int[][] w = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) w[i][j] = in.nextInt();
        System.out.println(cheapestTrials(n, m, a, b, w));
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
