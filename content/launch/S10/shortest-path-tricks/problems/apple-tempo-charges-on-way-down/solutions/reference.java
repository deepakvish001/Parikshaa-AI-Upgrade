import java.io.*;
import java.util.*;

public class Main {
    // height[0] is village 1. roads holds {u, v, len}. Return n values.
    static long[] leastCharge(int n, long capacity, int[] height, int[][] roads) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) {
            adj.get(r[0] - 1).add(new int[] {r[1] - 1, r[2]});
            adj.get(r[1] - 1).add(new int[] {r[0] - 1, r[2]});
        }
        long none = capacity + 1;
        long[] need = new long[n];
        Arrays.fill(need, none);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        need[n - 1] = 0;
        heap.add(new long[] {height[n - 1], n - 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int v = (int) top[1];
            if (top[0] != need[v] + height[v]) continue;
            for (int[] e : adj.get(v)) {  // viz: settle
                int u = e[0];
                long value = Math.max(0L, (long) e[1] + height[v] - height[u] + need[v]);
                if (value < need[u]) {
                    need[u] = value;
                    heap.add(new long[] {value + height[u], u});
                }
            }
        }
        for (int i = 0; i < n; i++)
            if (need[i] == none) need[i] = -1;
        return need;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long capacity = in.nextLong();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long x : leastCharge(n, capacity, height, roads)) out.append(x).append(' ');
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
