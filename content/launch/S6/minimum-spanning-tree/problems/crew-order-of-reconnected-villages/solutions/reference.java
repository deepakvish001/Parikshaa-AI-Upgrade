import java.io.*;
import java.util.*;

public class Main {
    // roads[i] is {u, v, c}. Fill order with the villages as they are reached and return the total cost.
    static long crewOrder(int n, int s, int[][] roads, List<Integer> order) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) {
            adj.get(r[0]).add(new int[] {r[2], r[1]});
            adj.get(r[1]).add(new int[] {r[2], r[0]});
        }
        boolean[] reached = new boolean[n + 1];
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        heap.add(new int[] {0, s});
        long total = 0;
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int v = top[1];
            if (!reached[v]) {  // viz: pop
                reached[v] = true;
                order.add(v);
                total += top[0];
                for (int[] p : adj.get(v))
                    if (!reached[p[1]]) heap.add(p);
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt();
        int[][] roads = new int[m][3];
        for (int[] r : roads)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        List<Integer> order = new ArrayList<>();
        long total = crewOrder(n, s, roads, order);
        System.out.println(order.size() + " " + total);
        StringBuilder out = new StringBuilder();
        for (int v : order) out.append(out.length() > 0 ? " " : "").append(v);
        System.out.println(out);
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
