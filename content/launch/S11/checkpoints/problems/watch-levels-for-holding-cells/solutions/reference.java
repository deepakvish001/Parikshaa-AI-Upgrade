import java.io.*;
import java.util.*;

public class Main {
    static final int BIG = 1000000000;
    static int[] to = new int[200000], cap = new int[200000], after = new int[200000], head;
    static int edges = 0;

    static void one(int u, int v, int c) {
        to[edges] = v;
        cap[edges] = c;
        after[edges] = head[u];
        head[u] = edges++;
    }

    static void link(int u, int v, int forward, int backward) {
        one(u, v, forward);
        one(v, u, backward);
    }

    static int flow(int size) {
        int total = 0;
        int[] level = new int[size], nxt = new int[size], queue = new int[size], path = new int[size];
        while (true) {
            Arrays.fill(level, -1);
            level[0] = 0;
            queue[0] = 0;
            int tail = 1;
            for (int h = 0; h < tail; h++)
                for (int e = head[queue[h]]; e >= 0; e = after[e])
                    if (cap[e] > 0 && level[to[e]] < 0) {
                        level[to[e]] = level[queue[h]] + 1;
                        queue[tail++] = to[e];
                    }
            if (level[1] < 0) return total;
            System.arraycopy(head, 0, nxt, 0, size);
            int depth = 0, u = 0;
            while (true) {
                if (u == 1) {
                    int push = BIG;
                    for (int i = 0; i < depth; i++) push = Math.min(push, cap[path[i]]);
                    for (int i = 0; i < depth; i++) {
                        cap[path[i]] -= push;
                        cap[path[i] ^ 1] += push;
                    }
                    total += push;  // viz: push
                    if (total >= BIG) return -1;
                    depth = 0;
                    u = 0;
                    continue;
                }
                int e = nxt[u];
                while (e >= 0 && !(cap[e] > 0 && level[to[e]] == level[u] + 1)) e = after[e];
                nxt[u] = e;
                if (e >= 0) {
                    path[depth++] = e;
                    u = to[e];
                } else if (u == 0) {
                    break;
                } else {
                    level[u] = -1;
                    u = to[path[--depth] ^ 1];
                    nxt[u] = after[nxt[u]];
                }
            }
        }
    }

    static int node(int cell, int t, int k) {
        if (t <= 1) return 0;
        if (t > k) return 1;
        return 2 + cell * (k - 1) + t - 2;
    }

    // cost[i][t-1] is the cost of level t for cell i (0-based). Cells in corridors and limits are 1-based.
    // corridors: {a, b, w}. limits: {a, b, d}, meaning level a - level b <= d. Return the smallest cost, or -1.
    static long quietestPlan(int n, int k, int[][] cost, int[][] corridors, int[][] limits) {
        int size = 2 + n * (k - 1);
        head = new int[size];
        Arrays.fill(head, -1);
        for (int i = 0; i < n; i++) {
            for (int t = 1; t <= k; t++) link(node(i, t, k), node(i, t + 1, k), cost[i][t - 1], 0);
            for (int t = 2; t < k; t++) link(node(i, t + 1, k), node(i, t, k), BIG, 0);
        }
        for (int[] c : corridors)
            for (int t = 2; t <= k; t++) link(node(c[0] - 1, t, k), node(c[1] - 1, t, k), c[2], c[2]);
        for (int[] c : limits)
            for (int t = 1; t <= k; t++) {
                int u = node(c[0] - 1, t, k), v = node(c[1] - 1, t - c[2], k);
                if (v != 0) link(u, v, BIG, 0);
            }
        return flow(size);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), m = in.nextInt(), r = in.nextInt();
        int[][] cost = new int[n][k];
        for (int[] row : cost)
            for (int t = 0; t < k; t++) row[t] = in.nextInt();
        int[][] corridors = new int[m][3], limits = new int[r][3];
        for (int[] c : corridors)
            for (int j = 0; j < 3; j++) c[j] = in.nextInt();
        for (int[] c : limits)
            for (int j = 0; j < 3; j++) c[j] = in.nextInt();
        System.out.println(quietestPlan(n, k, cost, corridors, limits));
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
