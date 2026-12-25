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
    static long[] deep, b1, b2, b3, b4;

    static void put(int i, long c, long first, long k, long second) {
        for (; i <= n_; i += i & -i) {
            b1[i] += c;
            b2[i] += first;
            b3[i] += k;
            b4[i] += second;
        }
    }

    static void add(int low, int high, long c, long k) {
        put(low, c, c * low, k, k * deep[low - 1]);
        put(high + 1, -c, -c * (high + 1), -k, -k * deep[high]);
    }

    static long total(int p) {
        long a = 0, b = 0, c = 0, d = 0;
        for (int i = p; i > 0; i &= i - 1) {
            a += b1[i];
            b += b2[i];
            c += b3[i];
            d += b4[i];
        }
        return a * (p + 1) - b + c * deep[p] - d;
    }

    // parent[i] for i = 2..n. Each query is {1, u, v, s}, {2, u, v, 0} or {3, u, 0, 0}.
    static List<Long> siltBaskets(int n, int[] parent, int[][] queries) {
        Hld h = new Hld(n, parent);
        n_ = n;
        deep = new long[n + 1];
        b1 = new long[n + 1];
        b2 = new long[n + 1];
        b3 = new long[n + 1];
        b4 = new long[n + 1];
        for (int v = 1; v <= n; v++) deep[h.pos[v]] = h.dep[v];
        for (int p = 1; p <= n; p++) deep[p] += deep[p - 1];
        List<Long> answers = new ArrayList<>();
        int[][] rising = new int[64][2], falling = new int[64][2];
        for (int[] query : queries) {
            int kind = query[0], u = query[1], v = query[2], s = query[3];
            if (kind == 3) {
                answers.add(total(h.pos[u] + h.sz[u] - 1) - total(h.pos[u] - 1));  // viz: sub
                continue;
            }
            int x = u, y = v, meeting, ups = 0, downs = 0;
            while (h.top[x] != h.top[y]) {
                if (h.dep[h.top[x]] >= h.dep[h.top[y]]) {
                    rising[ups][0] = h.pos[h.top[x]];
                    rising[ups++][1] = h.pos[x];
                    x = h.par[h.top[x]];
                } else {
                    falling[downs][0] = h.pos[h.top[y]];
                    falling[downs++][1] = h.pos[y];
                    y = h.par[h.top[y]];
                }
            }
            if (h.dep[x] >= h.dep[y]) {
                rising[ups][0] = h.pos[y];
                rising[ups++][1] = h.pos[x];
                meeting = y;
            } else {
                falling[downs][0] = h.pos[x] + 1;
                falling[downs++][1] = h.pos[y];
                rising[ups][0] = h.pos[x];
                rising[ups++][1] = h.pos[x];
                meeting = x;
            }
            if (kind == 1) {
                for (int i = 0; i < ups; i++) add(rising[i][0], rising[i][1], s + h.dep[u], -1);
                for (int i = 0; i < downs; i++) add(falling[i][0], falling[i][1], s + h.dep[u] - 2 * h.dep[meeting], 1);
            } else {
                long answer = 0;
                for (int i = 0; i < ups; i++) answer += total(rising[i][1]) - total(rising[i][0] - 1);
                for (int i = 0; i < downs; i++) answer += total(falling[i][1]) - total(falling[i][0] - 1);
                answers.add(answer);  // viz: ask
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] queries = new int[q][4];
        for (int[] query : queries) {
            query[0] = in.nextInt();
            query[1] = in.nextInt();
            if (query[0] < 3) query[2] = in.nextInt();
            if (query[0] == 1) query[3] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : siltBaskets(n, parent, queries)) out.append(answer).append('\n');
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
