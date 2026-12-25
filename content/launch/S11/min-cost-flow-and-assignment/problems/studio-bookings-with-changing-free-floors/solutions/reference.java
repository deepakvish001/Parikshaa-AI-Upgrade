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

    static long bestBookings(int d, int k, int[] c, int[] l, int[] r, int[] fee) {
        int s = d + 1, t = d + 2;
        Net net = new Net(d + 3);
        int before = 0;
        for (int day = 0; day <= d; day++) {
            int now = day < d ? c[day] : 0;
            int change = now - before;  // viz: day
            before = now;
            if (change > 0) net.add(s, day, change, 0);
            else if (change < 0) net.add(day, t, -change, 0);
            if (day < d) net.add(day, day + 1, 1000, 0);
        }
        for (int i = 0; i < k; i++) net.add(l[i] - 1, r[i], 1, -fee[i]);
        long total = 0;
        while (true) {
            long[] step = net.augment(s, t, (long) 1e18);
            if (step[0] == 0) return total;
            total -= step[0] * step[1];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int d = in.nextInt(), k = in.nextInt();
        int[] c = new int[d], l = new int[k], r = new int[k], fee = new int[k];
        for (int i = 0; i < d; i++) c[i] = in.nextInt();
        for (int i = 0; i < k; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
            fee[i] = in.nextInt();
        }
        System.out.println(bestBookings(d, k, c, l, r, fee));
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
