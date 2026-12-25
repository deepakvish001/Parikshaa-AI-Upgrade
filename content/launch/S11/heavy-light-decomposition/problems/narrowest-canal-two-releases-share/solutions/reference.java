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
    static int[] tree;

    static int lowest(int left, int right) {
        int best = 2000000000;
        for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) best = Math.min(best, tree[left++]);
            if ((right & 1) == 1) best = Math.min(best, tree[--right]);
        }
        return best;
    }

    static int apart(Hld h, int u, int v) {
        return h.dep[u] + h.dep[v] - 2 * h.dep[h.meet(u, v)];
    }

    static int pathMin(Hld h, int u, int v) {
        int best = 2000000000;
        while (h.top[u] != h.top[v]) {
            if (h.dep[h.top[u]] < h.dep[h.top[v]]) {
                int t = u;
                u = v;
                v = t;
            }
            best = Math.min(best, lowest(h.pos[h.top[u]], h.pos[u]));
            u = h.par[h.top[u]];
        }
        if (h.dep[u] > h.dep[v]) {
            int t = u;
            u = v;
            v = t;
        }
        return Math.min(best, lowest(h.pos[u] + 1, h.pos[v]));
    }

    // parent[i] and width[i] for i = 2..n. Each query is {1, i, w, 0, 0} or {2, a, b, c, d}.
    static List<Integer> sharedNarrowest(int n, int[] parent, int[] width, int[][] queries) {
        Hld h = new Hld(n, parent);
        base = 1;
        while (base <= n) base *= 2;
        tree = new int[2 * base];
        Arrays.fill(tree, 2000000000);
        for (int v = 2; v <= n; v++) tree[base + h.pos[v]] = width[v];
        for (int i = base - 1; i > 0; i--) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
        List<Integer> answers = new ArrayList<>();
        for (int[] query : queries) {
            if (query[0] == 1) {
                int i = base + h.pos[query[1]];
                tree[i] = query[2];
                for (i >>= 1; i > 0; i >>= 1) tree[i] = Math.min(tree[2 * i], tree[2 * i + 1]);
                continue;
            }
            int a = query[1], b = query[2], c = query[3], d = query[4];
            int p = 0, q = 0;
            int[] ends = {h.meet(a, c), h.meet(a, d), h.meet(b, c), h.meet(b, d)};
            for (int x : ends) {
                boolean both = apart(h, a, x) + apart(h, x, b) == apart(h, a, b) && apart(h, c, x) + apart(h, x, d) == apart(h, c, d);
                if (both && (p == 0 || h.dep[x] > h.dep[p])) p = x;
            }
            q = p;
            for (int x : ends) {
                boolean both = apart(h, a, x) + apart(h, x, b) == apart(h, a, b) && apart(h, c, x) + apart(h, x, d) == apart(h, c, d);
                if (p != 0 && both && apart(h, p, x) > apart(h, p, q)) q = x;
            }
            answers.add(p != q ? pathMin(h, p, q) : -1);  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1], width = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        for (int i = 2; i <= n; i++) width[i] = in.nextInt();
        int[][] queries = new int[q][5];
        for (int[] query : queries) {
            query[0] = in.nextInt();
            for (int j = 1; j <= (query[0] == 1 ? 2 : 4); j++) query[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : sharedNarrowest(n, parent, width, queries)) out.append(answer).append('\n');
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
