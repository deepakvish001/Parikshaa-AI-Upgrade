import java.io.*;
import java.util.*;

public class Main {
    // parent[i] and cost[i] for i = 1..n (parent[1] = 0), deals: {v, u, p}. Return the n profits.
    static long[] bestBranches(int n, int[] parent, int[] cost, int[][] deals) {
        int[] depth = new int[n + 1];
        for (int x = 2; x <= n; x++) depth[x] = depth[parent[x]] + 1;
        List<PriorityQueue<int[]>> waiting = new ArrayList<>();
        for (int x = 0; x <= n; x++) waiting.add(new PriorityQueue<>((a, b) -> b[0] - a[0]));
        for (int[] d : deals) waiting.get(d[0]).add(new int[] {depth[d[1]], d[2]});
        long[] best = new long[n + 1];
        for (int x = n; x >= 1; x--) {
            PriorityQueue<int[]> heap = waiting.get(x);
            int left = cost[x];
            while (left > 0 && !heap.isEmpty()) {
                int[] deal = heap.peek();
                int paid = Math.min(left, deal[1]);
                left -= paid;
                deal[1] -= paid;
                if (deal[1] == 0) heap.poll();
            }
            long kept = 0;
            while (!heap.isEmpty() && heap.peek()[0] == depth[x]) kept += heap.poll()[1];
            best[x] += kept;  // viz: station
            int up = parent[x];
            best[up] += best[x];
            PriorityQueue<int[]> other = waiting.get(up);
            if (heap.size() > other.size()) {
                waiting.set(up, heap);
                heap = other;
                other = waiting.get(up);
            }
            other.addAll(heap);
            waiting.set(x, null);
        }
        return Arrays.copyOfRange(best, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] parent = new int[n + 1], cost = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) cost[i] = in.nextInt();
        int[][] deals = new int[m][];
        for (int i = 0; i < m; i++) deals[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
        long[] answer = bestBranches(n, parent, cost, deals);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(i > 0 ? " " : "").append(answer[i]);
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
