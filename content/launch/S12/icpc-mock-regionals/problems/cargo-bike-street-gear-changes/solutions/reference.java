import java.io.*;
import java.util.*;

public class Main {
    // Street j joins u[j] and v[j], needs gear g[j] and takes t[j] seconds.
    static long fastestRide(int n, int m, int[] u, int[] v, int[] g, int[] t) {
        long base = 200000;
        long[] keys = new long[2 * m];
        for (int j = 0; j < m; j++) {
            keys[2 * j] = u[j] * base + g[j];
            keys[2 * j + 1] = v[j] * base + g[j];
        }
        Arrays.sort(keys);
        int total = 0;
        for (long key : keys) if (total == 0 || keys[total - 1] != key) keys[total++] = key;
        List<List<int[]>> links = new ArrayList<>();
        for (int i = 0; i < total; i++) links.add(new ArrayList<>());
        for (int j = 0; j < m; j++) {
            int a = Arrays.binarySearch(keys, 0, total, u[j] * base + g[j]);
            int b = Arrays.binarySearch(keys, 0, total, v[j] * base + g[j]);
            links.get(a).add(new int[] {b, t[j]});
            links.get(b).add(new int[] {a, t[j]});
        }
        for (int i = 1; i < total; i++) {
            if (keys[i] / base != keys[i - 1] / base) continue;
            int w = (int) (keys[i] - keys[i - 1]);
            links.get(i).add(new int[] {i - 1, w});
            links.get(i - 1).add(new int[] {i, w});
        }
        long[] best = new long[total];
        Arrays.fill(best, Long.MAX_VALUE);
        PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
        for (int i = 0; i < total; i++) {
            if (keys[i] / base == 1) {
                best[i] = 0;
                heap.add(new long[] {0, i});
            }
        }
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int x = (int) top[1];
            if (d > best[x]) continue;
            if (keys[x] / base == n) return d;  // viz: arrive
            for (int[] link : links.get(x)) {
                int y = link[0];
                if (d + link[1] < best[y]) {
                    best[y] = d + link[1];  // viz: better
                    heap.add(new long[] {best[y], y});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m], g = new int[m], t = new int[m];
        for (int j = 0; j < m; j++) {
            u[j] = in.nextInt();
            v[j] = in.nextInt();
            g[j] = in.nextInt();
            t[j] = in.nextInt();
        }
        System.out.println(fastestRide(n, m, u, v, g, t));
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
