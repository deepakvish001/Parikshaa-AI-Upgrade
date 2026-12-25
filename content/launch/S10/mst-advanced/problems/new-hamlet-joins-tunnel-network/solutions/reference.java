import java.io.*;
import java.util.*;

public class Main {
    static final int LOG = 14;
    static int[][] up, best;
    static int[] depth, tin, size, idx;

    static int lca(int x, int y) {
        if (depth[x] < depth[y]) { int t = x; x = y; y = t; }
        for (int k = LOG - 1; k >= 0; k--)
            if (depth[x] - (1 << k) >= depth[y]) x = up[k][x];
        if (x == y) return x;
        for (int k = LOG - 1; k >= 0; k--)
            if (up[k][x] != up[k][y]) { x = up[k][x]; y = up[k][y]; }
        return up[0][x];
    }

    static int dearest(int x, int top) {
        int result = 0;
        for (int k = LOG - 1; k >= 0; k--)
            if (depth[x] - (1 << k) >= depth[top]) {
                result = Math.max(result, best[k][x]);
                x = up[k][x];
            }
        return result;
    }

    static void byTin(int[] nodes) {
        long[] keys = new long[nodes.length];
        for (int i = 0; i < nodes.length; i++) keys[i] = (long) tin[nodes[i]] * 100000 + nodes[i];
        Arrays.sort(keys);
        for (int i = 0; i < nodes.length; i++) nodes[i] = (int) (keys[i] % 100000);
    }

    // old tunnels u, v, w; offer j owns the next k[j] entries of a and c.
    // Return the q smallest total costs.
    static long[] joinCosts(int n, int q, int[] u, int[] v, int[] w, int[] k, int[] a, int[] c) {
        up = new int[LOG][n + 1];
        best = new int[LOG][n + 1];
        depth = new int[n + 1];
        tin = new int[n + 1];
        size = new int[n + 1];
        idx = new int[n + 1];
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], cost = new int[2 * n];
        Arrays.fill(head, -1);
        long base = 0;
        for (int i = 0, e = 0; i < n - 1; i++) {
            to[e] = v[i]; cost[e] = w[i]; next[e] = head[u[i]]; head[u[i]] = e++;
            to[e] = u[i]; cost[e] = w[i]; next[e] = head[v[i]]; head[v[i]] = e++;
            base += w[i];
        }
        Arrays.fill(up[0], 1);
        Arrays.fill(size, 1);
        int[] order = new int[n], stack = new int[n + 1];
        int top = 1, count = 0;
        stack[0] = 1;
        while (top > 0) {
            int x = stack[--top];
            tin[x] = count;
            order[count++] = x;
            for (int e = head[x]; e >= 0; e = next[e]) {
                int y = to[e];
                if (y != up[0][x]) {
                    up[0][y] = x;
                    best[0][y] = cost[e];
                    depth[y] = depth[x] + 1;
                    stack[top++] = y;
                }
            }
        }
        for (int i = n - 1; i > 0; i--) size[up[0][order[i]]] += size[order[i]];
        for (int lv = 1; lv < LOG; lv++)
            for (int x = 0; x <= n; x++) {
                up[lv][x] = up[lv - 1][up[lv - 1][x]];
                best[lv][x] = Math.max(best[lv - 1][x], best[lv - 1][up[lv - 1][x]]);
            }
        long[] out = new long[q];
        int at = 0;
        for (int j = 0; j < q; j++) {
            int marked = k[j];
            int[] first = Arrays.copyOfRange(a, at, at + marked);
            byTin(first);
            int[] all = Arrays.copyOf(first, 2 * marked - 1);
            for (int i = 0; i + 1 < marked; i++) all[marked + i] = lca(first[i], first[i + 1]);
            byTin(all);
            int hamlet = 0;
            for (int i = 0; i < all.length; i++)
                if (i == 0 || all[i] != all[i - 1]) all[hamlet++] = all[i];
            for (int i = 0; i < hamlet; i++) idx[all[i]] = i;
            int[][] edges = new int[marked + hamlet - 1][];
            int m = 0;
            for (int i = at; i < at + marked; i++) edges[m++] = new int[] {c[i], idx[a[i]], hamlet};
            at += marked;
            long total = base;
            int depthOfChain = 0;
            for (int i = 0; i < hamlet; i++) {
                int x = all[i];
                while (depthOfChain > 0 && tin[x] >= tin[stack[depthOfChain - 1]] + size[stack[depthOfChain - 1]]) depthOfChain--;
                if (depthOfChain > 0) {
                    int above = stack[depthOfChain - 1];
                    int weight = dearest(x, above);
                    total -= weight;
                    edges[m++] = new int[] {weight, i, idx[above]};
                }
                stack[depthOfChain++] = x;
            }
            int[] dsu = new int[hamlet + 1];
            for (int i = 0; i <= hamlet; i++) dsu[i] = i;
            Arrays.sort(edges, (p, r) -> Integer.compare(p[0], r[0]));
            for (int[] edge : edges) {
                int x = edge[1], y = edge[2];
                while (dsu[x] != x) x = dsu[x] = dsu[dsu[x]];
                while (dsu[y] != y) y = dsu[y] = dsu[dsu[y]];
                if (x != y) {
                    dsu[x] = y;
                    total += edge[0];
                }
            }
            out[j] = total;  // viz: offer
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], w = new int[n - 1], k = new int[q];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        int[] a = new int[20000], c = new int[20000];
        int at = 0;
        for (int j = 0; j < q; j++) {
            k[j] = in.nextInt();
            for (int i = 0; i < k[j]; i++, at++) {
                a[at] = in.nextInt();
                c[at] = in.nextInt();
            }
        }
        StringBuilder sb = new StringBuilder();
        for (long t : joinCosts(n, q, u, v, w, k, a, c)) sb.append(t).append('\n');
        System.out.print(sb);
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
