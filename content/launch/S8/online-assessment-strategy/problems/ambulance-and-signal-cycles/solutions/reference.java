import java.io.*;
import java.util.*;

public class Main {
    // Return the earliest arrival second at junction n, or -1.
    static long earliestArrival(int n, int[] u, int[] v, int[] len, int[] g, int[] r) {
        List<List<int[]>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int i = 0; i < u.length; i++) {
            near.get(u[i]).add(new int[] {v[i], i});
            near.get(v[i]).add(new int[] {u[i], i});
        }
        long[] best = new long[n + 1];
        Arrays.fill(best, -1);
        best[1] = 0;
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long time = top[0];
            int x = (int) top[1];
            if (time > best[x]) continue;
            if (x == n) return time;  // viz: pop
            for (int[] e : near.get(x)) {
                int y = e[0], i = e[1];
                long cycle = g[i] + r[i];
                long wait = time % cycle;
                long start = wait < g[i] ? time : time + cycle - wait;
                if (best[y] < 0 || start + len[i] < best[y]) {
                    best[y] = start + len[i];
                    heap.add(new long[] {best[y], y});
                }
            }
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m], len = new int[m], g = new int[m], r = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            len[i] = in.nextInt();
            g[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        System.out.println(earliestArrival(n, u, v, len, g, r));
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
