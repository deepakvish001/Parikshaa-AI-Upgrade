import java.io.*;
import java.util.*;

public class Main {
    static long[] farAll(List<int[]>[] roads, int x) {
        long[] dist = new long[roads.length];
        Arrays.fill(dist, Long.MAX_VALUE);
        PriorityQueue<long[]> todo = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        dist[1] = 0;
        todo.add(new long[] {0, 1});
        while (!todo.isEmpty()) {
            long[] top = todo.poll();
            int at = (int) top[1];
            if (top[0] > dist[at]) continue;
            for (int[] r : roads[at])
                if (r[2] >= x && top[0] + r[1] < dist[r[0]]) {
                    dist[r[0]] = top[0] + r[1];
                    todo.add(new long[] {dist[r[0]], r[0]});
                }
        }
        return dist;
    }

    static int largestLoad(int n, int k, long T, int[] shops, int[][] lanes) {
        @SuppressWarnings("unchecked")
        List<int[]>[] roads = new List[n + 1];
        for (int i = 0; i <= n; i++) roads[i] = new ArrayList<>();
        int[] values = new int[lanes.length];
        for (int j = 0; j < lanes.length; j++) {
            int[] l = lanes[j];
            roads[l[0]].add(new int[] {l[1], l[2], l[3]});
            roads[l[1]].add(new int[] {l[0], l[2], l[3]});
            values[j] = l[3];
        }
        Arrays.sort(values);
        long[] back = farAll(roads, 1);
        long[] costs = new long[shops.length];
        int low = 0, high = values.length;
        while (low < high) {
            int mid = low + (high - low) / 2;
            long[] out = farAll(roads, values[mid]);
            int found = 0;
            for (int p : shops)
                if (out[p] != Long.MAX_VALUE) costs[found++] = out[p] + back[p];
            Arrays.sort(costs, 0, found);
            long walk = 0;
            for (int i = 0; i < Math.min(k, found); i++) walk += costs[i];
            if (found >= k && walk <= T) low = mid + 1;  // viz: test
            else high = mid;
        }
        return low > 0 ? values[low - 1] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), k = in.nextInt();
        long T = in.nextLong();
        int[] shops = new int[s];
        for (int i = 0; i < s; i++) shops[i] = in.nextInt();
        int[][] lanes = new int[m][4];
        for (int[] l : lanes)
            for (int i = 0; i < 4; i++) l[i] = in.nextInt();
        System.out.println(largestLoad(n, k, T, shops, lanes));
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
