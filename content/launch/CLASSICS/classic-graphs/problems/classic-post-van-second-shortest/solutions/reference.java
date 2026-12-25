import java.io.*;
import java.util.*;

public class Main {
    // roads[i] is {u, v, w}, a two-way road. Return the second best length, or -1.
    static long secondRoute(int n, int[][] roads) {
        List<int[]>[] graph = new List[n + 1];
        for (int i = 0; i <= n; i++) graph[i] = new ArrayList<>();
        for (int[] r : roads) {
            graph[r[0]].add(new int[] {r[1], r[2]});
            graph[r[1]].add(new int[] {r[0], r[2]});
        }
        long far = Long.MAX_VALUE / 2;
        long[] first = new long[n + 1];
        long[] second = new long[n + 1];
        Arrays.fill(first, far);
        Arrays.fill(second, far);
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        first[1] = 0;
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long length = top[0];
            int office = (int) top[1];
            if (length > second[office]) continue;
            for (int[] road : graph[office]) {
                int nxt = road[0];
                long total = length + road[1];
                if (total < first[nxt]) {
                    second[nxt] = first[nxt];
                    first[nxt] = total;  // viz: best
                    heap.add(new long[] {total, nxt});
                } else if (first[nxt] < total && total < second[nxt]) {
                    second[nxt] = total;  // viz: next
                    heap.add(new long[] {total, nxt});
                }
            }
        }
        return second[n] < far ? second[n] : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) roads[i][j] = in.nextInt();
        System.out.println(secondRoute(n, roads));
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
