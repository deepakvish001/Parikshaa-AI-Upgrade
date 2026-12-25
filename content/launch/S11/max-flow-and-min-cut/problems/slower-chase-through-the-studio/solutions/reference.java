import java.io.*;
import java.util.*;

public class Main {
    static class Net {
        int[] head, nxt, to, level, it, order;
        long[] cap;
        int used = 0;

        Net(int size, int calls) {
            head = new int[size];
            Arrays.fill(head, -1);
            level = new int[size];
            it = new int[size];
            order = new int[size];
            nxt = new int[2 * calls];
            to = new int[2 * calls];
            cap = new long[2 * calls];
        }

        void half(int u, int v, long c) {
            to[used] = v;
            cap[used] = c;
            nxt[used] = head[u];
            head[u] = used++;
        }

        void add(int u, int v, long c, long back) {
            half(u, v, c);
            half(v, u, back);
        }

        boolean layers(int s, int t) {
            Arrays.fill(level, -1);
            level[s] = 0;
            order[0] = s;
            int size = 1;
            for (int k = 0; k < size; k++) {
                int u = order[k];
                for (int e = head[u]; e >= 0; e = nxt[e])
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[u] + 1;
                        order[size++] = to[e];
                    }
            }
            return level[t] >= 0;
        }

        long push(int u, int t, long most) {
            if (u == t) return most;
            for (; it[u] >= 0; it[u] = nxt[it[u]]) {
                int e = it[u], v = to[e];
                if (cap[e] > 0 && level[v] == level[u] + 1) {
                    long got = push(v, t, Math.min(most, cap[e]));
                    if (got > 0) {
                        cap[e] -= got;
                        cap[e ^ 1] += got;
                        return got;
                    }
                }
            }
            level[u] = -1;
            return 0;
        }

        long run(int s, int t) {
            long total = 0;
            while (layers(s, t)) {
                System.arraycopy(head, 0, it, 0, head.length);
                long got;
                while ((got = push(s, t, Long.MAX_VALUE)) > 0) total += got;
            }
            return total;
        }
    }
    // pay[i] is the cost of room i + 1; passages holds {u, v, t}. Return the cost or -1.
    static long cheapestBlock(int n, long[] pay, int[][] passages) {
        List<List<int[]>> roads = new ArrayList<>();
        for (int i = 0; i <= n; i++) roads.add(new ArrayList<>());
        for (int[] p : passages) {
            roads.get(p[0]).add(new int[] {p[1], p[2]});
            roads.get(p[1]).add(new int[] {p[0], p[2]});
        }
        long far = 1000000000000000000L, huge = 1000000000000000L;
        long[] dist = new long[n + 1];
        Arrays.fill(dist, far);
        dist[1] = 0;
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        heap.add(new long[] {0, 1});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int u = (int) top[1];
            if (top[0] > dist[u]) continue;
            for (int[] road : roads.get(u)) {
                long d = top[0] + road[1];
                if (d < dist[road[0]]) {
                    dist[road[0]] = d;
                    heap.add(new long[] {d, road[0]});
                }
            }
        }
        if (dist[n] == far) return 0;
        Net net = new Net(2 * n + 2, n + 2 * passages.length);
        for (int r = 1; r <= n; r++) net.add(2 * r, 2 * r + 1, r == 1 || r == n ? huge : pay[r - 1], 0);
        for (int u = 1; u <= n; u++)
            for (int[] road : roads.get(u)) {
                int v = road[0];
                if (dist[u] + road[1] == dist[v]) {
                    if (u == 1 && v == n) return -1;
                    net.add(2 * u + 1, 2 * v, huge, 0);  // viz: keep
                }
            }
        return net.run(2, 2 * n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] pay = new long[n];
        for (int i = 0; i < n; i++) pay[i] = in.nextLong();
        int[][] passages = new int[m][3];
        for (int[] p : passages)
            for (int i = 0; i < 3; i++) p[i] = in.nextInt();
        System.out.println(cheapestBlock(n, pay, passages));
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
