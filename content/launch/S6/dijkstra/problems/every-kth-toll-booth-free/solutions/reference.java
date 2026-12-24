import java.io.*;
import java.util.*;

public class Main {
    // Each highway is {u, v, toll}. Return the least money from city 1 to city n, or -1.
    static long cheapestWithCard(int n, int k, int[][] highways) {
        List<List<int[]>> graph = new ArrayList<>();
        for (int i = 0; i <= n; i++) graph.add(new ArrayList<>());
        for (int[] r : highways) {
            graph.get(r[0]).add(new int[] {r[1], r[2]});
            graph.get(r[1]).add(new int[] {r[0], r[2]});
        }
        long[] dist = new long[(n + 1) * k];
        Arrays.fill(dist, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(a -> a[0]));
        dist[k] = 0;
        heap.add(new long[] {0, k});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int state = (int) top[1];
            if (d > dist[state]) continue;
            int u = state / k, c = state % k;
            int step = (c + 1) % k;
            for (int[] edge : graph.get(u)) {
                long nd = c == k - 1 ? d : d + edge[1];
                int into = edge[0] * k + step;
                if (dist[into] == -1 || nd < dist[into]) {
                    dist[into] = nd;  // viz: move
                    heap.add(new long[] {nd, into});
                }
            }
        }
        long best = -1;
        for (int c = 0; c < k; c++) {
            long x = dist[n * k + c];
            if (x >= 0 && (best < 0 || x < best)) best = x;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[][] highways = new int[m][3];
        for (int[] r : highways)
            for (int i = 0; i < 3; i++) r[i] = in.nextInt();
        System.out.println(cheapestWithCard(n, k, highways));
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
