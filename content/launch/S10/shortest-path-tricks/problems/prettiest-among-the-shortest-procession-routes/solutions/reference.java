import java.io.*;
import java.util.*;

public class Main {
    // roads holds {u, v, len, view}. Return the largest score, or -1.
    static int bestView(int n, int[][] roads) {
        List<List<int[]>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] r : roads) {
            adj.get(r[0]).add(new int[] {r[1], r[2], r[3]});
            adj.get(r[1]).add(new int[] {r[0], r[2], r[3]});
        }
        long[] far = new long[n + 1];
        Arrays.fill(far, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        List<Integer> order = new ArrayList<>();
        far[1] = 0;
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int u = (int) top[1];
            if (top[0] != far[u]) continue;
            order.add(u);
            for (int[] e : adj.get(u))
                if (top[0] + e[1] < far[e[0]]) {
                    far[e[0]] = top[0] + e[1];
                    heap.add(new long[] {far[e[0]], e[0]});
                }
        }
        if (far[n] == Long.MAX_VALUE) return -1;
        List<int[]> tight = new ArrayList<>();
        for (int u : order)
            for (int[] e : adj.get(u))
                if (far[u] + e[1] == far[e[0]]) tight.add(new int[] {u, e[0], e[2]});
        int[] scores = new int[tight.size()];
        for (int i = 0; i < scores.length; i++) scores[i] = tight.get(i)[2];
        Arrays.sort(scores);
        int low = 0, high = scores.length - 1;
        while (low < high) {
            int mid = (low + high + 1) / 2;
            int[] total = new int[n + 1];
            Arrays.fill(total, -n);
            total[1] = 0;
            for (int[] e : tight) total[e[1]] = Math.max(total[e[1]], total[e[0]] + (e[2] >= scores[mid] ? 1 : -1));
            if (total[n] >= 0) low = mid;  // viz: guess
            else high = mid - 1;
        }
        return scores[low];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][4];
        for (int[] r : roads)
            for (int j = 0; j < 4; j++) r[j] = in.nextInt();
        System.out.println(bestView(n, roads));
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
