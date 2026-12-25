import java.io.*;
import java.util.*;

public class Main {
    // offers[i] = {l, r, c}. Return the smallest total fee, or -1 when the rules cannot be kept.
    static long cheapestWatch(int t, int[] lo, int[] hi, int[][] offers) {
        int source = t + 1, sink = t + 2, nodes = t + 3;
        int limit = 2 * (offers.length + 3 * t + 10);
        int[] head = new int[nodes], next = new int[limit], to = new int[limit], cap = new int[limit];
        long[] cost = new long[limit];
        java.util.Arrays.fill(head, -1);
        int m = 0, need = 0, before = 0;
        java.util.ArrayList<int[]> list = new java.util.ArrayList<>();
        for (int night = 0; night <= t; night++) {
            int now = night < t ? hi[night] : 0;
            int change = now - before;
            before = now;
            if (change > 0) {
                list.add(new int[] {source, night, change, 0});
                need += change;
            } else if (change < 0) list.add(new int[] {night, sink, -change, 0});
            if (night < t) list.add(new int[] {night, night + 1, hi[night] - lo[night], 0});
        }
        for (int[] o : offers) list.add(new int[] {o[0] - 1, o[1], 1, o[2]});
        for (int[] e : list) {
            to[m] = e[1];
            cap[m] = e[2];
            cost[m] = e[3];
            next[m] = head[e[0]];
            head[e[0]] = m++;
            to[m] = e[0];
            cost[m] = -e[3];
            next[m] = head[e[1]];
            head[e[1]] = m++;
        }
        long inf = 1L << 60;
        long[] pot = new long[nodes], dist = new long[nodes];
        int[] came = new int[nodes];
        long total = 0;
        while (need > 0) {
            java.util.Arrays.fill(dist, inf);
            dist[source] = 0;
            java.util.PriorityQueue<long[]> heap = new java.util.PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
            heap.add(new long[] {0, source});
            while (!heap.isEmpty()) {
                long[] top = heap.poll();
                int u = (int) top[1];
                if (top[0] > dist[u]) continue;
                for (int e = head[u]; e >= 0; e = next[e]) {
                    if (cap[e] == 0) continue;
                    int v = to[e];
                    long nd = top[0] + pot[u] + cost[e] - pot[v];
                    if (nd < dist[v]) {  // viz: take
                        dist[v] = nd;
                        came[v] = e;
                        heap.add(new long[] {nd, v});
                    }
                }
            }
            if (dist[sink] >= inf) return -1;
            for (int u = 0; u < nodes; u++)
                if (dist[u] < inf) pot[u] += dist[u];
            int push = need;
            for (int v = sink; v != source; v = to[came[v] ^ 1]) push = Math.min(push, cap[came[v]]);
            for (int v = sink; v != source; v = to[came[v] ^ 1]) {
                cap[came[v]] -= push;
                cap[came[v] ^ 1] += push;
            }
            need -= push;
            total += push * (pot[sink] - pot[source]);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        int n = in.nextInt();
        int[] lo = new int[t], hi = new int[t];
        for (int i = 0; i < t; i++) lo[i] = in.nextInt();
        for (int i = 0; i < t; i++) hi[i] = in.nextInt();
        int[][] offers = new int[n][3];
        for (int i = 0; i < n; i++)
            for (int k = 0; k < 3; k++) offers[i][k] = in.nextInt();
        System.out.println(cheapestWatch(t, lo, hi, offers));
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
