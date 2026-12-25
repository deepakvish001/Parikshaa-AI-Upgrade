import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total time, or -1. Each edge is {u, v, t, f}.
    static long fastestTaxi(int n, int s, int up, int down, int[][] edges) {
        if (n == 1) return 0;
        ArrayList<TreeSet<Integer>> channels = new ArrayList<>();
        for (int x = 0; x <= n; x++) channels.add(new TreeSet<>());
        channels.get(1).add(s);
        for (int[] e : edges) {
            channels.get(e[0]).add(e[3]);
            channels.get(e[1]).add(e[3]);
        }
        ArrayList<HashMap<Integer, Integer>> ids = new ArrayList<>();
        ArrayList<ArrayList<long[]>> graph = new ArrayList<>();
        ids.add(null);
        for (int x = 1; x <= n; x++) {
            HashMap<Integer, Integer> here = new HashMap<>();
            int before = 0;
            for (int f : channels.get(x)) {
                int at = graph.size();
                graph.add(new ArrayList<>());
                if (!here.isEmpty()) {
                    long gap = f - before;
                    graph.get(at - 1).add(new long[] {at, gap * up});
                    graph.get(at).add(new long[] {at - 1, gap * down});
                }
                here.put(f, at);
                before = f;
            }
            ids.add(here);
        }
        for (int[] e : edges) {
            int a = ids.get(e[0]).get(e[3]), b = ids.get(e[1]).get(e[3]);
            graph.get(a).add(new long[] {b, e[2]});
            graph.get(b).add(new long[] {a, e[2]});
        }
        long[] best = new long[graph.size()];
        Arrays.fill(best, Long.MAX_VALUE);
        boolean[] goal = new boolean[graph.size()];
        for (int at : ids.get(n).values()) goal[at] = true;
        PriorityQueue<long[]> queue = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        int start = ids.get(1).get(s);
        best[start] = 0;
        queue.add(new long[] {0, start});
        while (!queue.isEmpty()) {
            long[] top = queue.poll();
            long time = top[0];
            int at = (int) top[1];
            if (time > best[at]) continue;
            if (goal[at]) return time;  // viz: relax
            for (long[] edge : graph.get(at)) {
                int to = (int) edge[0];
                if (time + edge[1] < best[to]) {
                    best[to] = time + edge[1];
                    queue.add(new long[] {best[to], to});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), up = in.nextInt(), down = in.nextInt();
        int[][] edges = new int[m][4];
        for (int[] e : edges)
            for (int i = 0; i < 4; i++) e[i] = in.nextInt();
        System.out.println(fastestTaxi(n, s, up, down, edges));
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
