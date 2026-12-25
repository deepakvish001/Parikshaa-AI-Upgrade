import java.io.*;
import java.util.*;

public class Main {
    // roads[i] is {u, v, w, t}. Return the least minutes or -1.
    static long quickestTrip(int n, int[][] roads) {
        List<List<int[]>> out = new ArrayList<>();
        for (int i = 0; i <= n; i++) out.add(new ArrayList<>());
        for (int[] r : roads) out.get(r[0]).add(r);
        long[] best = new long[4 * (n + 1)];
        Arrays.fill(best, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        best[4] = 0;
        heap.add(new long[] {0, 4});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();  // viz: pop
            long d = top[0];
            int state = (int) top[1];
            int node = state >> 2, used = state >> 1 & 1, last = state & 1;
            if (node == n) return d;
            if (d > best[state]) continue;
            for (int[] r : out.get(node)) {
                int v = r[1], w = r[2], t = r[3];
                int both = last & t;
                if (both == 1 && used == 1) continue;
                int key = v * 4 + 2 * (used | both) + t;
                if (d + w < best[key]) {
                    best[key] = d + w;
                    heap.add(new long[] {d + w, key});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][4];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 4; j++) roads[i][j] = in.nextInt();
        System.out.println(quickestTrip(n, roads));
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
