import java.io.*;
import java.util.*;

public class Main {
    // Each road is {u, v, toll}. Return {total, 1, ..., n}, or an empty array if there is no route.
    static long[] routeSheet(int n, int[][] roads) {
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        for (int[] r : roads) {
            graph.get(r[0]).add(new int[] {r[1], r[2]});
            graph.get(r[1]).add(new int[] {r[0], r[2]});
        }
        long[] dist = new long[n + 1];
        Arrays.fill(dist, -1);
        int[] hops = new int[n + 1], came = new int[n + 1];
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        dist[1] = 0;
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (int[] edge : graph.get(u)) {
                int v = edge[0];
                long nd = d + edge[1];
                if (dist[v] == -1 || nd < dist[v]) {
                    dist[v] = nd; hops[v] = hops[u] + 1; came[v] = u;  // viz: better
                    heap.add(new long[] {nd, v});
                } else if (nd == dist[v] && (hops[u] + 1 < hops[v] || (hops[u] + 1 == hops[v] && u < came[v]))) {
                    hops[v] = hops[u] + 1; came[v] = u;  // viz: tie
                }
            }
        }
        if (dist[n] == -1) return new long[0];
        List<Integer> back = new ArrayList<>();
        for (int at = n; at != 1; at = came[at]) back.add(at);
        back.add(1);
        long[] answer = new long[back.size() + 1];
        answer[0] = dist[n];
        for (int i = 0; i < back.size(); i++) answer[back.size() - i] = back.get(i);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        long[] answer = routeSheet(n, roads);
        if (answer.length == 0) {
            System.out.println(-1);
            return;
        }
        System.out.println(answer[0]);
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < answer.length; i++) out.append(answer[i]).append(' ');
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
