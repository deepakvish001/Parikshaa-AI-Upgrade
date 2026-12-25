import java.io.*;
import java.util.*;

public class Main {
    static class Hld {
        int[] par, sz, heavy, dep, top, pos;

        Hld(int n, int[] parent) {
            par = parent;
            sz = new int[n + 1];
            heavy = new int[n + 1];
            dep = new int[n + 1];
            top = new int[n + 1];
            pos = new int[n + 1];
            for (int v = 1; v <= n; v++) sz[v] = 1;
            for (int v = n; v > 1; v--) {
                int p = par[v];
                sz[p] += sz[v];
                if (sz[v] > sz[heavy[p]]) heavy[p] = v;
            }
            int[] room = new int[n + 1];
            top[1] = 1;
            pos[1] = 1;
            room[1] = 2 + sz[heavy[1]];
            for (int v = 2; v <= n; v++) {
                int p = par[v];
                dep[v] = dep[p] + 1;
                if (heavy[p] == v) {
                    pos[v] = pos[p] + 1;
                    top[v] = top[p];
                } else {
                    pos[v] = room[p];
                    room[p] += sz[v];
                    top[v] = v;
                }
                room[v] = pos[v] + 1 + sz[heavy[v]];
            }
        }

        int meet(int u, int v) {
            while (top[u] != top[v]) {
                if (dep[top[u]] < dep[top[v]]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                u = par[top[u]];
            }
            return dep[u] < dep[v] ? u : v;
        }
    }

    static int base;
    static int[] len, pre, suf, best;
    static int run, most;

    static void settle(int i) {
        int a = 2 * i, b = a + 1;
        pre[i] = pre[a] < len[a] ? pre[a] : len[a] + pre[b];
        suf[i] = suf[b] < len[b] ? suf[b] : len[b] + suf[a];
        best[i] = Math.max(Math.max(best[a], best[b]), suf[a] + pre[b]);
    }

    static void walk(int low, int high, boolean up) {
        int[] early = new int[64], late = new int[64];
        int a = 0, b = 0;
        for (int left = low + base, right = high + base + 1; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) early[a++] = left++;
            if ((right & 1) == 1) late[b++] = --right;
        }
        while (b > 0) early[a++] = late[--b];
        for (int j = 0; j < a; j++) {
            int i = early[up ? a - 1 - j : j];
            int head = up ? suf[i] : pre[i], tail = up ? pre[i] : suf[i];
            most = Math.max(most, Math.max(run + head, best[i]));
            run = tail == len[i] ? run + len[i] : tail;
        }
    }

    // parent[i] and depth[i] for i = 2..n. Each query is {u, v, d}.
    static int[] longestStretch(int n, int[] parent, int[] depth, int[][] queries) {
        Hld h = new Hld(n, parent);
        base = 1;
        while (base <= n) base *= 2;
        len = new int[2 * base];
        pre = new int[2 * base];
        suf = new int[2 * base];
        best = new int[2 * base];
        for (int i = 2 * base - 1; i > 0; i--) len[i] = i >= base ? 1 : 2 * len[2 * i];
        Integer[] canals = new Integer[n - 1];
        for (int v = 2; v <= n; v++) canals[v - 2] = v;
        Arrays.sort(canals, (a, b) -> Integer.compare(depth[b], depth[a]));
        Integer[] order = new Integer[queries.length];
        for (int k = 0; k < queries.length; k++) order[k] = k;
        Arrays.sort(order, (a, b) -> Integer.compare(queries[b][2], queries[a][2]));
        int[] answers = new int[queries.length];
        int at = 0;
        int[][] rising = new int[64][2], falling = new int[64][2];
        for (int k : order) {
            int u = queries[k][0], v = queries[k][1], d = queries[k][2];
            while (at < n - 1 && depth[canals[at]] >= d) {
                int i = base + h.pos[canals[at++]];
                pre[i] = suf[i] = best[i] = 1;
                for (i >>= 1; i > 0; i >>= 1) settle(i);
            }
            int ups = 0, downs = 0;
            while (h.top[u] != h.top[v]) {
                if (h.dep[h.top[u]] >= h.dep[h.top[v]]) {
                    rising[ups][0] = h.pos[h.top[u]];
                    rising[ups++][1] = h.pos[u];
                    u = h.par[h.top[u]];
                } else {
                    falling[downs][0] = h.pos[h.top[v]];
                    falling[downs++][1] = h.pos[v];
                    v = h.par[h.top[v]];
                }
            }
            if (h.dep[u] >= h.dep[v]) {
                rising[ups][0] = h.pos[v] + 1;
                rising[ups++][1] = h.pos[u];
            } else {
                falling[downs][0] = h.pos[u] + 1;
                falling[downs++][1] = h.pos[v];
            }
            run = 0;
            most = 0;
            for (int j = 0; j < ups; j++) walk(rising[j][0], rising[j][1], true);
            for (int j = downs - 1; j >= 0; j--) walk(falling[j][0], falling[j][1], false);
            answers[k] = most;  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], depth = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) depth[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] query : queries)
            for (int j = 0; j < 3; j++) query[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int answer : longestStretch(n, parent, depth, queries)) out.append(answer).append('\n');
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
