import java.io.*;
import java.util.*;

public class Main {
    static long[][] rooms;

    static long finish(int v, long t) {
        long s = rooms[v][0], o = rooms[v][1], width = rooms[v][2] - o;
        if (s == 0) return t;
        long target = t / 1440 * width + Math.min(Math.max(t % 1440 - o, 0L), width) + s;
        long days = (target - 1) / width;
        return days * 1440 + o + target - days * width;
    }

    static void relax(PriorityQueue<long[]> heap, long[] dist, int node, long t) {
        if (dist[node] < 0 || t < dist[node]) {
            dist[node] = t;
            heap.add(new long[] {t, node});
        }
    }

    // vans[i] = {f, p, r}, offices are counted from 0. Return the minute or -1.
    static long earliestArrival(int n, int start, int goal, long begin, long[][] vans, int[][] routes, long[][] drives) {
        int total = 0;
        for (int[] route : routes) total += route.length;
        int[] stops = new int[total];
        long[] legs = new long[total];
        List<List<long[]>> boards = new ArrayList<>();
        for (int v = 0; v < n; v++) boards.add(new ArrayList<>());
        int at = 0;
        for (int i = 0; i < vans.length; i++) {
            long offset = 0;
            for (int x = 0; x < routes[i].length; x++) {
                if (x + 1 < routes[i].length) {
                    boards.get(routes[i][x]).add(new long[] {at, vans[i][0] + offset, vans[i][1], vans[i][2]});
                    offset += drives[i][x];
                    legs[at] = drives[i][x];
                }
                stops[at++] = routes[i][x];
            }
        }
        long[] dist = new long[n + total];
        Arrays.fill(dist, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        relax(heap, dist, start, begin);
        while (!heap.isEmpty()) {
            long[] top = heap.poll();  // viz: pop
            long t = top[0];
            int node = (int) top[1];
            if (t != dist[node]) continue;
            if (node == goal) return t;
            if (node < n) {
                long ready = finish(node, t);
                for (long[] b : boards.get(node)) {
                    long j = ready > b[1] ? (ready - b[1] + b[2] - 1) / b[2] : 0;
                    if (j < b[3]) relax(heap, dist, n + (int) b[0] + 1, b[1] + j * b[2] + legs[(int) b[0]]);
                }
            } else {
                int e = node - n;
                relax(heap, dist, stops[e], t);
                if (legs[e] > 0) relax(heap, dist, node + 1, t + legs[e]);
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), start = in.nextInt(), goal = in.nextInt();
        long begin = in.nextLong();
        rooms = new long[n][3];
        for (int v = 0; v < n; v++)
            for (int i = 0; i < 3; i++) rooms[v][i] = in.nextLong();
        long[][] vans = new long[m][3];
        int[][] routes = new int[m][];
        long[][] drives = new long[m][];
        for (int i = 0; i < m; i++) {
            int k = in.nextInt();
            for (int q = 0; q < 3; q++) vans[i][q] = in.nextLong();
            routes[i] = new int[k];
            drives[i] = new long[k - 1];
            for (int x = 0; x < k; x++) routes[i][x] = in.nextInt() - 1;
            for (int x = 0; x + 1 < k; x++) drives[i][x] = in.nextLong();
        }
        System.out.println(earliestArrival(n, start - 1, goal - 1, begin, vans, routes, drives));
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
