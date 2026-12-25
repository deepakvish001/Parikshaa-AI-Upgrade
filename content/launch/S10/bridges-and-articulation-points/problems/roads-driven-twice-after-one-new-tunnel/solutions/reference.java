import java.io.*;
import java.util.*;

public class Main {
    static int[] par, top, level, weight;

    static int dist(int a, int b) {
        int i = a, j = b;
        while (top[i] != top[j]) {
            if (level[top[i]] < level[top[j]]) {
                int swap = i;
                i = j;
                j = swap;
            }
            i = par[top[i]];
        }
        int meet = level[i] < level[j] ? i : j;
        return weight[a] + weight[b] - 2 * weight[meet];
    }

    // plans[i] = {a, b, x, y}. Return one number for each plan.
    static int[] doubledRoads(int n, int[][] roads, int[][] plans) {
        int m = roads.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            int u = roads[i][0], v = roads[i][1];
            to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
            to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], via = new int[n + 1], order = new int[n], stack = new int[n];
        par = new int[n + 1];
        java.util.Arrays.fill(via, -1);
        int size = 0, seen = 1;
        order[0] = 1;
        stack[size++] = 1;
        tin[1] = low[1] = 1;
        while (size > 0) {
            int v = stack[size - 1];
            int e = head[v];
            if (e >= 0) {
                head[v] = nxt[e];
                if (e == (via[v] ^ 1)) continue;
                int u = to[e];
                if (tin[u] == 0) {
                    order[seen++] = u;
                    tin[u] = low[u] = seen;
                    par[u] = v;
                    via[u] = e;
                    stack[size++] = u;
                } else low[v] = Math.min(low[v], tin[u]);
            } else {
                size--;
                int p = par[v];
                if (p > 0) low[p] = Math.min(low[p], low[v]);
            }
        }
        int[] sub = new int[n + 1], heavy = new int[n + 1];
        java.util.Arrays.fill(sub, 1);
        for (int i = n - 1; i > 0; i--) {
            int v = order[i], p = par[v];
            sub[p] += sub[v];
            if (heavy[p] == 0 || sub[v] > sub[heavy[p]]) heavy[p] = v;
        }
        top = new int[n + 1];
        level = new int[n + 1];
        weight = new int[n + 1];
        top[1] = 1;
        for (int i = 1; i < n; i++) {
            int v = order[i], p = par[v];
            top[v] = heavy[p] == v ? top[p] : v;
            level[v] = level[p] + 1;
            weight[v] = weight[p] + (low[v] > tin[p] ? 1 : 0);  // viz: weigh
        }
        int[] answers = new int[plans.length];
        for (int k = 0; k < plans.length; k++) {
            int a = plans[k][0], b = plans[k][1], x = plans[k][2], y = plans[k][3];
            int along = dist(a, b);
            int both = along + dist(x, y);
            int other = Math.min(dist(a, x) + dist(b, y), dist(a, y) + dist(b, x));
            int shared = Math.max(0, (both - other) / 2);
            answers[k] = along - shared;  // viz: plan
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        int[][] roads = new int[m][2], plans = new int[q][4];
        for (int[] r : roads) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        for (int[] p : plans)
            for (int i = 0; i < 4; i++) p[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : doubledRoads(n, roads, plans)) out.append(x).append('\n');
        System.out.print(out);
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
