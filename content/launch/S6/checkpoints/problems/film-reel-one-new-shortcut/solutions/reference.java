import java.io.*;
import java.util.*;

public class Main {
    static final long FAR = 1000000000000000000L;

    static long[] times(int source, List<List<long[]>> graph) {
        long[] dist = new long[graph.size()];
        Arrays.fill(dist, FAR);
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        dist[source] = 0;
        heap.add(new long[] {0, source});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (long[] e : graph.get(u)) {
                int v = (int) e[0];
                if (d + e[1] < dist[v]) {
                    dist[v] = d + e[1];
                    heap.add(new long[] {dist[v], v});
                }
            }
        }
        return dist;
    }

    // Each road or offer is {a, b, minutes}. Return {time, offer number}.
    static long[] bestShortcut(int n, int[][] roads, int[][] offers) {
        List<List<long[]>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        for (int[] r : roads) {
            graph.get(r[0]).add(new long[] {r[1], r[2]});
            graph.get(r[1]).add(new long[] {r[0], r[2]});
        }
        long[] start = times(1, graph), stop = times(n, graph);
        long best = start[n];
        int pick = 0;
        for (int i = 0; i < offers.length; i++) {
            int[] o = offers[i];
            long t = Math.min(start[o[0]] + o[2] + stop[o[1]], start[o[1]] + o[2] + stop[o[0]]);  // viz: offer
            if (t < best) {
                best = t;
                pick = i + 1;
            }
        }
        return new long[] {best >= FAR ? -1 : best, pick};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] roads = new int[m][3], offers = new int[k][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        for (int[] r : offers)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        long[] answer = bestShortcut(n, roads, offers);
        System.out.println(answer[0] + " " + answer[1]);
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
