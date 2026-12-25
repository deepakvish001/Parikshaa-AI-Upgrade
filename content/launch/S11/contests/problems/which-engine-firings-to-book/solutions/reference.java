import java.io.*;
import java.util.*;

public class Main {
    static class Edge {
        int to, cap, rev;
        long cost;

        Edge(int to, int cap, long cost, int rev) {
            this.to = to;
            this.cap = cap;
            this.cost = cost;
            this.rev = rev;
        }
    }

    static List<List<Edge>> graph;

    static void add(int a, int b, int cap, long cost) {
        graph.get(a).add(new Edge(b, cap, cost, graph.get(b).size()));
        graph.get(b).add(new Edge(a, 0, -cost, graph.get(a).size() - 1));
    }

    // offers[j] = {l, r, v}. Return the largest total, or Long.MIN_VALUE when the limits cannot be met.
    static long bestIncome(int[] lo, int[] hi, int[][] offers) {
        int days = lo.length, n = offers.length;
        for (int x : lo)
            if (x > n) return Long.MIN_VALUE;
        int source = days + 1, sink = days + 2, size = days + 3;
        graph = new ArrayList<>();
        for (int x = 0; x < size; x++) graph.add(new ArrayList<>());
        int[] extra = new int[days + 1];
        extra[0] += n;
        extra[days] -= n;
        for (int d = 0; d < days; d++) {
            int top = Math.min(hi[d], n);
            add(d, d + 1, top - lo[d], 0);
            extra[d] -= n - top;
            extra[d + 1] += n - top;
        }
        for (int[] o : offers) {
            add(o[0] - 1, o[1], 1, -o[2]);  // viz: offer
        }
        int need = 0;
        for (int x = 0; x <= days; x++) {
            if (extra[x] > 0) {
                add(source, x, extra[x], 0);
                need += extra[x];
            } else if (extra[x] < 0) add(x, sink, -extra[x], 0);
        }
        final long INF = 1L << 60;
        long[] pot = new long[size];
        Arrays.fill(pot, INF);
        pot[source] = 0;
        for (int step = -1; step <= days; step++) {
            int x = step < 0 ? source : step;
            if (pot[x] == INF) continue;
            for (Edge e : graph.get(x))
                if (e.cap > 0) pot[e.to] = Math.min(pot[e.to], pot[x] + e.cost);
        }
        for (int x = 0; x < size; x++)
            if (pot[x] == INF) pot[x] = 0;
        long total = 0;
        while (need > 0) {
            long[] dist = new long[size];
            Arrays.fill(dist, INF);
            boolean[] done = new boolean[size];
            int[] from = new int[size];
            Edge[] via = new Edge[size];
            dist[source] = 0;
            while (true) {
                int x = -1;
                for (int y = 0; y < size; y++)
                    if (!done[y] && dist[y] < INF && (x < 0 || dist[y] < dist[x])) x = y;
                if (x < 0) break;
                done[x] = true;
                for (Edge e : graph.get(x)) {
                    long far = dist[x] + e.cost + pot[x] - pot[e.to];
                    if (e.cap > 0 && far < dist[e.to]) {
                        dist[e.to] = far;
                        from[e.to] = x;
                        via[e.to] = e;
                    }
                }
            }
            if (dist[sink] == INF) return Long.MIN_VALUE;
            for (int x = 0; x < size; x++)
                if (dist[x] < INF) pot[x] += dist[x];
            int send = need;
            for (int x = sink; x != source; x = from[x]) send = Math.min(send, via[x].cap);
            for (int x = sink; x != source; x = from[x]) {
                via[x].cap -= send;
                graph.get(x).get(via[x].rev).cap += send;
            }
            need -= send;
            total += send * (pot[sink] - pot[source]);  // viz: push
        }
        return -total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int days = in.nextInt(), n = in.nextInt();
        int[] lo = new int[days], hi = new int[days];
        for (int d = 0; d < days; d++) lo[d] = in.nextInt();
        for (int d = 0; d < days; d++) hi[d] = in.nextInt();
        int[][] offers = new int[n][3];
        for (int[] o : offers)
            for (int j = 0; j < 3; j++) o[j] = in.nextInt();
        long answer = bestIncome(lo, hi, offers);
        System.out.println(answer == Long.MIN_VALUE ? "IMPOSSIBLE" : String.valueOf(answer));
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
