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
    static long[] fen, value;

    static void put(int i, long d) {
        for (; i <= n_; i += i & -i) fen[i] += d;
    }

    static long total(int i) {
        long s = 0;
        for (; i > 0; i &= i - 1) s += fen[i];
        return s;
    }

    static void change(Hld h, int w, long x) {
        long d = x - value[w];
        value[w] = x;
        put(h.pos[w], d);
        if (w > 1 && h.top[w] == w) put(h.pos[h.par[w]], d);
    }

    // parent[i] for i = 2..n, water[i] for i = 1..n. Each query is {1, w, x} or {2, u, v}.
    static List<Long> waterNearRoute(int n, int[] parent, int[] water, int[][] queries) {
        Hld h = new Hld(n, parent);
        n_ = n;
        fen = new long[n + 1];
        value = new long[n + 1];
        for (int v = 1; v <= n; v++) change(h, v, water[v]);
        List<Long> answers = new ArrayList<>();
        for (int[] query : queries) {
            int u = query[1], v = query[2];
            if (query[0] == 1) {
                change(h, u, v);
                continue;
            }
            long answer = 0;
            while (h.top[u] != h.top[v]) {
                if (h.dep[h.top[u]] < h.dep[h.top[v]]) {
                    int t = u;
                    u = v;
                    v = t;
                }
                int head = h.top[u];
                answer += total(h.pos[u]) - total(h.pos[head] - 1);
                answer += value[h.heavy[u]];
                answer -= value[head];
                u = h.par[head];
            }
            if (h.dep[u] > h.dep[v]) {
                int t = u;
                u = v;
                v = t;
            }
            answer += total(h.pos[v]) - total(h.pos[u] - 1);
            answer += value[h.heavy[v]];
            answer += value[h.par[u]];
            answers.add(answer);  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], water = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 1; i <= n; i++) water[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int[] query : queries)
            for (int j = 0; j < 3; j++) query[j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long answer : waterNearRoute(n, parent, water, queries)) out.append(answer).append('\n');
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
