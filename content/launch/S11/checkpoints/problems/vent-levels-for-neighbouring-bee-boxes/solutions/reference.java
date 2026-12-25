import java.io.*;
import java.util.*;

public class Main {
    static List<List<long[]>> g;
    static int[] dist, nextArc;

    // an arc is {to, index of the reverse arc, capacity}
    static void add(int a, int b, long forward, long backward) {
        g.get(a).add(new long[] {b, g.get(b).size(), forward});
        g.get(b).add(new long[] {a, g.get(a).size() - 1, backward});
    }

    static long push(int v, int sink, long most) {
        if (v == sink) return most;
        for (; nextArc[v] < g.get(v).size(); nextArc[v]++) {
            long[] e = g.get(v).get(nextArc[v]);
            int to = (int) e[0];
            if (e[2] <= 0 || dist[to] != dist[v] - 1) continue;
            long got = push(to, sink, Math.min(most, e[2]));
            if (got > 0) {
                e[2] -= got;
                g.get(to).get((int) e[1])[2] += got;
                return got;
            }
        }
        dist[v] = -1;
        return 0;
    }

    static boolean levels(int source, int sink) {
        Arrays.fill(dist, -1);
        Arrays.fill(nextArc, 0);
        dist[sink] = 0;
        int[] queue = new int[dist.length];
        queue[0] = sink;
        for (int k = 0, size = 1; k < size; k++) {
            int v = queue[k];
            for (long[] e : g.get(v)) {
                int to = (int) e[0];
                if (dist[to] < 0 && g.get(to).get((int) e[1])[2] > 0) {
                    dist[to] = dist[v] + 1;
                    queue[size++] = to;
                }
            }
        }
        return dist[source] >= 0;
    }

    // p[i][j] is the cost of level j+1 for box i (0-based); a wall is {u, v, w} with boxes from 1.
    static long leastTrouble(int n, int k, int d, long[][] p, long[][] walls) {
        int source = n * (k - 1), sink = source + 1;
        long far = 100000000000000L;
        g = new ArrayList<>();
        for (int i = 0; i <= sink; i++) g.add(new ArrayList<>());
        dist = new int[sink + 1];
        nextArc = new int[sink + 1];
        for (int i = 0; i < n; i++) {
            int first = i * (k - 1);
            add(source, first, p[i][0], 0);  // viz: chain
            for (int j = 1; j < k - 1; j++) add(first + j - 1, first + j, p[i][j], far);
            add(first + k - 2, sink, p[i][k - 1], 0);
        }
        for (long[] wall : walls) {
            int a = (int) (wall[0] - 1) * (k - 1), b = (int) (wall[1] - 1) * (k - 1);
            for (int j = 0; j < k - 1; j++) add(a + j, b + j, wall[2], wall[2]);
            for (int j = 0; j < k - 1 - d; j++) {
                add(a + j + d, b + j, far, 0);
                add(b + j + d, a + j, far, 0);
            }
        }
        long total = 0;
        while (levels(source, sink)) {
            for (long got = push(source, sink, far); got > 0; got = push(source, sink, far)) {
                total += got;  // viz: push
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt(), d = in.nextInt();
        long[][] p = new long[n][k];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < k; j++) p[i][j] = in.nextLong();
        long[][] walls = new long[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) walls[i][j] = in.nextLong();
        System.out.println(leastTrouble(n, k, d, p, walls));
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
