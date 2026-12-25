import java.io.*;
import java.util.*;

public class Main {
    // Track i joins u[i] and v[i], takes w[i] minutes on channel c[i]. Return the fewest minutes, or -1.
    static long quickestDrive(int n, int m, int s, int[] u, int[] v, int[] w, int[] c) {
        if (n == 1) return 0;
        final long shift = 1L << 30;
        long[] all = new long[2 * m + 1];
        all[0] = shift + s;
        for (int i = 0; i < m; i++) {
            all[2 * i + 1] = u[i] * shift + c[i];
            all[2 * i + 2] = v[i] * shift + c[i];
        }
        Arrays.sort(all);
        int total = 1;
        for (int i = 1; i < all.length; i++) if (all[i] != all[total - 1]) all[total++] = all[i];
        long[] keys = Arrays.copyOf(all, total);
        List<List<long[]>> graph = new ArrayList<>();
        for (int i = 0; i < total; i++) graph.add(new ArrayList<>());
        for (int i = 1; i < total; i++) {
            if (keys[i] / shift == keys[i - 1] / shift) {
                long turn = keys[i] - keys[i - 1];
                graph.get(i).add(new long[] {i - 1, turn});
                graph.get(i - 1).add(new long[] {i, turn});
            }
        }
        for (int i = 0; i < m; i++) {
            int a = Arrays.binarySearch(keys, u[i] * shift + c[i]), b = Arrays.binarySearch(keys, v[i] * shift + c[i]);
            graph.get(a).add(new long[] {b, w[i]});
            graph.get(b).add(new long[] {a, w[i]});
        }
        long[] dist = new long[total];
        Arrays.fill(dist, -1);
        PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        int start = Arrays.binarySearch(keys, shift + s);
        dist[start] = 0;
        heap.add(new long[] {0, start});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d != dist[x]) continue;
            if (keys[x] / shift == n) return d;  // viz: pop
            for (long[] edge : graph.get(x)) {
                int y = (int) edge[0];
                if (dist[y] < 0 || d + edge[1] < dist[y]) {
                    dist[y] = d + edge[1];
                    heap.add(new long[] {dist[y], y});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt();
        int[] u = new int[m], v = new int[m], w = new int[m], c = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(quickestDrive(n, m, s, u, v, w, c));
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
