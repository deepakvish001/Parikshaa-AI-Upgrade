import java.io.*;
import java.util.*;

public class Main {
    // roads holds {u, v, w}. Return the guaranteed time, or -1.
    static long guaranteedTime(int n, int closures, int[][] roads) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) {
            adj.get(r[0]).add(new int[] {r[1], r[2]});
            adj.get(r[1]).add(new int[] {r[0], r[2]});
        }
        long none = 1000000000000000000L;
        long[][] layers = new long[closures + 1][n + 1];
        for (int k = 0; k <= closures; k++) {
            long[] floor = new long[n + 1];
            long[] value = layers[k];
            for (int u = 1; u < n; u++) {
                List<int[]> out = adj.get(u);
                if (out.size() <= k) {
                    floor[u] = none;
                    continue;
                }
                long[] choices = new long[out.size()];
                for (int j = 1; j <= k; j++) {
                    int i = 0;
                    for (int[] e : out) choices[i++] = e[1] + layers[k - j][e[0]];
                    Arrays.sort(choices);
                    floor[u] = Math.max(floor[u], choices[j]);
                }
            }
            PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
            Arrays.fill(value, none);
            value[n] = 0;
            heap.add(new long[] {0, n});
            while (!heap.isEmpty()) {
                long[] top = heap.poll();
                int v = (int) top[1];
                if (top[0] != value[v]) continue;
                for (int[] e : adj.get(v)) {  // viz: settle
                    int u = e[0];
                    long time = Math.max(floor[u], top[0] + e[1]);
                    if (time < value[u]) {
                        value[u] = time;
                        heap.add(new long[] {time, u});
                    }
                }
            }
        }
        return layers[closures][1] < none ? layers[closures][1] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), closures = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        System.out.println(guaranteedTime(n, closures, roads));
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
