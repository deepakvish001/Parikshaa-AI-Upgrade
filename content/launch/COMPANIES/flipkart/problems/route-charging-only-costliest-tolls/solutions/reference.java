import java.io.*;
import java.util.*;

public class Main {
    // Road j joins u[j] and v[j] with toll w[j]. Return the smallest amount from 1 to n, or -1.
    static long cheapestTrip(int n, int m, int K, int[] u, int[] v, long[] w) {
        ArrayList<ArrayList<long[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int j = 0; j < m; j++) {
            near.get(u[j]).add(new long[] {v[j], w[j]});
            near.get(v[j]).add(new long[] {u[j], w[j]});
        }
        TreeSet<Long> levels = new TreeSet<>();
        levels.add(0L);
        for (long x : w) levels.add(x);
        long best = -1;
        for (long level : levels) {
            long[] dist = new long[n + 1];
            Arrays.fill(dist, -1);
            dist[1] = 0;
            PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
            heap.add(new long[] {0, 1});
            while (!heap.isEmpty()) {
                long[] top = heap.poll();
                long d = top[0];
                int at = (int) top[1];
                if (d > dist[at]) continue;
                if (at == n) break;
                for (long[] road : near.get(at)) {
                    int to = (int) road[0];
                    long step = d + Math.max(0, road[1] - level);
                    if (dist[to] < 0 || step < dist[to]) {
                        dist[to] = step;
                        heap.add(new long[] {step, to});
                    }
                }
            }
            if (dist[n] < 0) return -1;
            long total = dist[n] + K * level;
            if (best < 0 || total < best) best = total;  // viz: try
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), K = in.nextInt();
        int[] u = new int[m], v = new int[m];
        long[] w = new long[m];
        for (int j = 0; j < m; j++) {
            u[j] = in.nextInt();
            v[j] = in.nextInt();
            w[j] = in.nextLong();
        }
        System.out.println(cheapestTrip(n, m, K, u, v, w));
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
