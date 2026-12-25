import java.io.*;
import java.util.*;

public class Main {
    static int lowest(long[] keys, int total, long key) {
        return Arrays.binarySearch(keys, 0, total, key);
    }

    static long fastestTrip(int n, int[][] roads) {
        if (n == 1) return 0;
        int m = roads.length;
        long[] all = new long[2 * m + 1];
        all[0] = 1L << 32;
        for (int i = 0; i < m; i++) {
            all[2 * i + 1] = ((long) roads[i][0] << 32) | roads[i][2];
            all[2 * i + 2] = ((long) roads[i][1] << 32) | roads[i][2];
        }
        Arrays.sort(all);
        int total = 0;
        for (long key : all)
            if (total == 0 || all[total - 1] != key) all[total++] = key;
        int[] head = new int[total], next = new int[6 * m + 1], to = new int[6 * m + 1], cost = new int[6 * m + 1];
        int used = 0;
        Arrays.fill(head, -1);
        int[][] list = new int[6 * m][];
        int count = 0;
        for (int i = 1; i < total; i++)
            if (all[i] >> 32 == all[i - 1] >> 32) {
                list[count++] = new int[] {i - 1, i, (int) (all[i] - all[i - 1])};
                list[count++] = new int[] {i, i - 1, 0};
            }
        for (int[] r : roads) {
            int a = lowest(all, total, ((long) r[0] << 32) | r[2]);
            int b = lowest(all, total, ((long) r[1] << 32) | r[2]);
            list[count++] = new int[] {a, b, r[3]};
            list[count++] = new int[] {b, a, r[3]};
        }
        for (int i = 0; i < count; i++) {
            to[used] = list[i][1];
            cost[used] = list[i][2];
            next[used] = head[list[i][0]];
            head[list[i][0]] = used++;
        }
        long[] dist = new long[total];
        Arrays.fill(dist, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        int start = lowest(all, total, 1L << 32);
        dist[start] = 0;
        heap.add(new long[] {0, start});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();  // viz: pop
            long d = top[0];
            int x = (int) top[1];
            if (d > dist[x]) continue;
            if (all[x] >> 32 == n) return d;
            for (int e = head[x]; e >= 0; e = next[e]) {
                int y = to[e];
                if (dist[y] < 0 || d + cost[e] < dist[y]) {
                    dist[y] = d + cost[e];
                    heap.add(new long[] {dist[y], y});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][4];
        for (int[] r : roads)
            for (int k = 0; k < 4; k++) r[k] = in.nextInt();
        System.out.println(fastestTrip(n, roads));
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
