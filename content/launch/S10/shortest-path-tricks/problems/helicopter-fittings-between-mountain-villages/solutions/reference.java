import java.io.*;
import java.util.*;

public class Main {
    static void reach(long[] far, PriorityQueue<long[]> heap, int node, long time) {
        if (time < far[node]) {
            far[node] = time;
            heap.add(new long[] {time, node});
        }
    }

    // need[0] is village 1. paths holds {u, v, w}. Return the fewest minutes.
    static long rescueTime(int n, int fare, int[] price, int[] need, int[][] paths) {
        int bits = price.length;
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        for (int[] p : paths) {
            adj.get(p[0] - 1).add(new int[] {p[1] - 1, p[2]});
            adj.get(p[1] - 1).add(new int[] {p[0] - 1, p[2]});
        }
        List<List<Integer>> lands = new ArrayList<>();
        for (int s = 0; s < 1 << bits; s++) lands.add(new ArrayList<>());
        for (int i = 0; i < n; i++) lands.get(need[i]).add(i);
        long[] far = new long[n + (1 << bits)];
        Arrays.fill(far, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        reach(far, heap, 0, 0);
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d != far[x]) continue;
            if (x == n - 1) return d;  // viz: take
            if (x < n) {
                reach(far, heap, n + need[x], d + fare);
                for (int[] e : adj.get(x)) reach(far, heap, e[0], d + e[1]);
            } else {
                int s = x - n;
                for (int v : lands.get(s)) reach(far, heap, v, d);
                for (int b = 0; b < bits; b++) reach(far, heap, n + (s ^ (1 << b)), (s >> b & 1) == 1 ? d : d + price[b]);
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), bits = in.nextInt(), fare = in.nextInt();
        int[] price = new int[bits];
        int[] need = new int[n];
        for (int i = 0; i < bits; i++) price[i] = in.nextInt();
        for (int i = 0; i < n; i++) need[i] = in.nextInt();
        int[][] paths = new int[m][3];
        for (int[] p : paths)
            for (int j = 0; j < 3; j++) p[j] = in.nextInt();
        System.out.println(rescueTime(n, fare, price, need, paths));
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
