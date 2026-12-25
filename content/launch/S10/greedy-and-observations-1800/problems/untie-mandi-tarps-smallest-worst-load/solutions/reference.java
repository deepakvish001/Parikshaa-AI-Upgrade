import java.io.*;
import java.util.*;

public class Main {
    // Stalls are 1..n, h[i - 1] is stall i; each sheet is {u, v, w}. Return the smallest worst load.
    static long worstLoad(long[] h, int[][] sheets) {
        int n = h.length;
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        long[] load = new long[n + 1];
        for (int i = 1; i <= n; i++) load[i] = h[i - 1];
        for (int[] s : sheets) {
            near.get(s[0]).add(new int[] {s[1], s[2]});
            near.get(s[1]).add(new int[] {s[0], s[2]});
            load[s[0]] += s[2];
            load[s[1]] += s[2];
        }
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        for (int i = 1; i <= n; i++) heap.add(new long[] {load[i], i});
        boolean[] closed = new boolean[n + 1];
        long worst = 0;
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int i = (int) top[1];
            if (closed[i]) continue;
            closed[i] = true;
            worst = Math.max(worst, top[0]);  // viz: close
            for (int[] e : near.get(i)) {
                int j = e[0];
                if (closed[j]) continue;
                load[j] -= e[1];
                heap.add(new long[] {load[j], j});  // viz: lower
            }
        }
        return worst;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = in.nextLong();
        int[][] sheets = new int[m][];
        for (int j = 0; j < m; j++) sheets[j] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        System.out.println(worstLoad(h, sheets));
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
