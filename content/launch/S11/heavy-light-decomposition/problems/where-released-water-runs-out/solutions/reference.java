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

    static int n_;
    static long[] one, two;

    static void put(long[] tree, int i, long value) {
        for (; i <= n_; i += i & -i) tree[i] += value;
    }

    static void add(int low, int high, long x) {
        put(one, low, x);
        put(one, high + 1, -x);
        put(two, low, x * (low - 1));
        put(two, high + 1, -x * high);
    }

    static long total(int p) {
        long a = 0, b = 0;
        for (int i = p; i > 0; i &= i - 1) {
            a += one[i];
            b += two[i];
        }
        return a * p - b;
    }

    static int fits(long limit) {
        int p = 0;
        long a = 0, b = 0;
        for (int step = Integer.highestOneBit(n_); step > 0; step >>= 1) {
            int nxt = p + step;
            if (nxt <= n_ && (a + one[nxt]) * nxt - (b + two[nxt]) <= limit) {
                p = nxt;
                a += one[nxt];
                b += two[nxt];
            }
        }
        return p;
    }

    // parent[i] for i = 2..n, need[i] for i = 1..n. Each query is {1, u, v, w} or {2, u, x, 0}.
    static List<Integer> waterRunsOut(int n, int[] parent, int[] need, long[][] queries) {
        Hld h = new Hld(n, parent);
        int[] node = new int[n + 1];
        for (int v = 1; v <= n; v++) node[h.pos[v]] = v;
        n_ = n;
        one = new long[n + 2];
        two = new long[n + 2];
        for (int v = 1; v <= n; v++) add(h.pos[v], h.pos[v], need[v]);
        List<Integer> answers = new ArrayList<>();
        int[][] rising = new int[64][2], falling = new int[64][2];
        for (long[] query : queries) {
            int u = (int) query[1];
            if (query[0] == 2) {
                add(h.pos[u], h.pos[u] + h.sz[u] - 1, query[2]);
                continue;
            }
            int v = (int) query[2];
            long w = query[3];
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
                rising[ups][0] = h.pos[v];
                rising[ups++][1] = h.pos[u];
            } else {
                falling[downs][0] = h.pos[u];
                falling[downs++][1] = h.pos[v];
            }
            int answer = 0;
            for (int i = 0; i < ups && answer == 0; i++) {
                long upto = total(rising[i][1]), used = upto - total(rising[i][0] - 1);
                if (used > w) answer = node[fits(upto - w - 1) + 1];
                w -= used;
            }
            for (int i = downs - 1; i >= 0 && answer == 0; i--) {
                long before = total(falling[i][0] - 1), used = total(falling[i][1]) - before;
                if (used > w) answer = node[fits(before + w) + 1];
                w -= used;
            }
            answers.add(answer);  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], need = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) need[i] = in.nextInt();
        long[][] queries = new long[q][4];
        for (long[] query : queries) {
            query[0] = in.nextLong();
            query[1] = in.nextLong();
            query[2] = in.nextLong();
            if (query[0] == 1) query[3] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : waterRunsOut(n, parent, need, queries)) out.append(answer).append('\n');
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
