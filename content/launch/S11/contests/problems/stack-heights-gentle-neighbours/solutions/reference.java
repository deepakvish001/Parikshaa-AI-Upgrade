import java.io.*;
import java.util.*;

public class Main {
    static int[] to = new int[40000], next = new int[40000], head, level, at;
    static long[] room = new long[40000];
    static int count = 0, sink;

    static void add(int u, int v, long c) {
        to[count] = v;
        room[count] = c;
        next[count] = head[u];
        head[u] = count++;
    }

    static void edge(int u, int v, long forward, long backward) {
        add(u, v, forward);
        add(v, u, backward);
    }

    static long send(int u, long limit) {
        if (u == sink) return limit;
        for (; at[u] >= 0; at[u] = next[at[u]]) {
            int e = at[u], v = to[e];
            if (room[e] == 0 || level[v] != level[u] + 1) continue;
            long got = send(v, Math.min(limit, room[e]));
            if (got > 0) {
                room[e] -= got;
                room[e ^ 1] += got;
                return got;
            }
        }
        level[u] = -1;
        return 0;
    }

    static long flow(int source) {
        long total = 0;
        int[] line = new int[sink + 1];
        while (true) {
            java.util.Arrays.fill(level, -1);
            level[source] = 0;
            line[0] = source;
            for (int i = 0, size = 1; i < size; i++)
                for (int e = head[line[i]]; e >= 0; e = next[e])
                    if (room[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[line[i]] + 1;
                        line[size++] = to[e];
                    }
            if (level[sink] < 0) return total;
            at = head.clone();
            for (long got = send(source, Long.MAX_VALUE); got > 0; got = send(source, Long.MAX_VALUE)) total += got;
        }
    }

    // cost[i][x] for places 0..n-1, pairs holds {a, b, w, d} with places from 1. Return the smallest total.
    static long cheapestHeights(int n, int k, int[][] cost, int[][] pairs) {
        long far = 1000000000000L;
        int steps = k - 1, source = n * steps;
        sink = source + 1;
        head = new int[sink + 1];
        level = new int[sink + 1];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < n; i++) {
            int base = i * steps;
            edge(source, base, cost[i][0], 0);  // viz: chain
            for (int x = 1; x < steps; x++) edge(base + x - 1, base + x, cost[i][x], far);
            edge(base + steps - 1, sink, cost[i][steps], 0);
        }
        for (int[] p : pairs) {
            int u = (p[0] - 1) * steps, v = (p[1] - 1) * steps, w = p[2], d = p[3];
            for (int x = 0; x < steps; x++) {
                edge(u + x, v + x, w, w);  // viz: link
                if (x >= d) {
                    edge(u + x, v + x - d, far, 0);
                    edge(v + x, u + x - d, far, 0);
                }
            }
        }
        return flow(source);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt();
        int[][] cost = new int[n][k];
        for (int i = 0; i < n; i++)
            for (int x = 0; x < k; x++) cost[i][x] = in.nextInt();
        int[][] pairs = new int[m][4];
        for (int j = 0; j < m; j++)
            for (int t = 0; t < 4; t++) pairs[j][t] = in.nextInt();
        System.out.println(cheapestHeights(n, k, cost, pairs));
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
