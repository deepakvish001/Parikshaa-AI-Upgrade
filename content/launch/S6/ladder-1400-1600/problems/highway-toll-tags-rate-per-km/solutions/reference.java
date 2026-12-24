import java.io.*;
import java.util.*;

public class Main {
    // roads[i] is {u, v, len}.
    static long cheapestTrip(int n, int[] rate, long[] price, int[][] roads) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] road : roads) {
            near.get(road[0]).add(new int[] {road[1], road[2]});
            near.get(road[1]).add(new int[] {road[0], road[2]});
        }
        int[] seen = new int[n + 1];
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        heap.add(new long[] {0, 1, 10});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long cost = top[0];
            int u = (int) top[1], k = (int) top[2];
            if ((seen[u] >> k & 1) != 0) continue;
            seen[u] |= 1 << k;  // viz: settle
            if (u == n) return cost;
            int r = rate[u - 1];
            if (r != 0 && (seen[u] >> r & 1) == 0) heap.add(new long[] {cost + price[u - 1], u, r});
            for (int[] e : near.get(u))
                if ((seen[e[0]] >> k & 1) == 0) heap.add(new long[] {cost + (long) e[1] * k, e[0], k});
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] rate = new int[n];
        long[] price = new long[n];
        for (int i = 0; i < n; i++) {
            rate[i] = in.nextInt();
            price[i] = in.nextLong();
        }
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int k = 0; k < 3; k++) roads[i][k] = in.nextInt();
        System.out.println(cheapestTrip(n, rate, price, roads));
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
