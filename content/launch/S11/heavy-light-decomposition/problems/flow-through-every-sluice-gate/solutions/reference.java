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

    static final long FAR = 1000000000000000000L;
    static int base;
    static long[][] ahead, back;

    static long pass(long[] gate, long x) {
        return Math.min(gate[2], Math.max(gate[1], x + gate[0]));
    }

    static void join(long[] into, long[] first, long[] then) {
        long add = first[0] + then[0];
        long low = pass(then, first[1]), high = pass(then, first[2]);
        into[0] = add;
        into[1] = low;
        into[2] = high;
    }

    static int cover(int left, int right, int[] nodes) {
        int count = 0, late = 0;
        int[] tail = new int[64];
        for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
            if ((left & 1) == 1) nodes[count++] = left++;
            if ((right & 1) == 1) tail[late++] = --right;
        }
        while (late > 0) nodes[count++] = tail[--late];
        return count;
    }

    // gates[i] = {add, low, high} for i = 1..n. Each query is {1, u, add, low, high} or {2, u, v, x, 0}.
    static List<Long> throughGates(int n, int[] parent, int[][] gates, int[][] queries) {
        Hld h = new Hld(n, parent);
        base = 1;
        while (base <= n) base *= 2;
        ahead = new long[2 * base][];
        back = new long[2 * base][];
        for (int i = 0; i < 2 * base; i++) {
            ahead[i] = new long[] {0, -FAR, FAR};
            back[i] = new long[] {0, -FAR, FAR};
        }
        for (int v = 1; v <= n; v++)
            for (int j = 0; j < 3; j++) ahead[base + h.pos[v]][j] = back[base + h.pos[v]][j] = gates[v][j];
        for (int i = base - 1; i > 0; i--) {
            join(ahead[i], ahead[2 * i], ahead[2 * i + 1]);
            join(back[i], back[2 * i + 1], back[2 * i]);
        }
        List<Long> answers = new ArrayList<>();
        int[][] rising = new int[64][2], falling = new int[64][2];
        int[] nodes = new int[128];
        for (int[] query : queries) {
            int u = query[1];
            if (query[0] == 1) {
                int i = base + h.pos[u];
                for (int j = 0; j < 3; j++) ahead[i][j] = back[i][j] = query[2 + j];
                for (i >>= 1; i > 0; i >>= 1) {
                    join(ahead[i], ahead[2 * i], ahead[2 * i + 1]);
                    join(back[i], back[2 * i + 1], back[2 * i]);
                }
                continue;
            }
            int v = query[2];
            long x = query[3];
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
            for (int k = 0; k < ups; k++)
                for (int i = cover(rising[k][0], rising[k][1], nodes) - 1; i >= 0; i--) x = pass(back[nodes[i]], x);
            for (int k = downs - 1; k >= 0; k--) {
                int count = cover(falling[k][0], falling[k][1], nodes);
                for (int i = 0; i < count; i++) x = pass(ahead[nodes[i]], x);
            }
            answers.add(x);  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        int[][] gates = new int[n + 1][3];
        for (int i = 1; i <= n; i++)
            for (int j = 0; j < 3; j++) gates[i][j] = in.nextInt();
        int[][] queries = new int[q][5];
        for (int[] query : queries) {
            query[0] = in.nextInt();
            for (int j = 1; j <= (query[0] == 1 ? 4 : 3); j++) query[j] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long answer : throughGates(n, parent, gates, queries)) out.append(answer).append('\n');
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
