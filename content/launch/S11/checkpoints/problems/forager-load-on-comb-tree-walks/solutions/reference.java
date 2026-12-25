import java.io.*;
import java.util.*;

public class Main {
    static long[][] fwd, bwd;
    static int base;

    static long apply(long[] s, long x) { return Math.min(s[2], Math.max(s[1], x + s[0])); }

    static long[] then(long[] f, long[] g) { return new long[] {f[0] + g[0], apply(g, f[1]), apply(g, f[2])}; }

    static void pull(int i) {
        fwd[i] = then(fwd[2 * i], fwd[2 * i + 1]);
        bwd[i] = then(bwd[2 * i + 1], bwd[2 * i]);
    }

    static long run(int left, int right, long x, boolean backward) {
        int[] first = new int[40], last = new int[40];
        int f = 0, g = 0;
        for (int l = left + base, r = right + base + 1; l < r; l /= 2, r /= 2) {
            if ((l & 1) == 1) first[f++] = l++;
            if ((r & 1) == 1) last[g++] = --r;
        }
        if (backward) {
            for (int k = 0; k < g; k++) x = apply(bwd[last[k]], x);
            for (int k = f - 1; k >= 0; k--) x = apply(bwd[first[k]], x);
        } else {
            for (int k = 0; k < f; k++) x = apply(fwd[first[k]], x);
            for (int k = g - 1; k >= 0; k--) x = apply(fwd[last[k]], x);
        }
        return x;
    }

    // a[v] for v = 1..n. An operation is {1, v, d, 0} or {2, u, v, x}.
    static List<Long> foragerLoads(int n, long c, long[] a, int[][] edges, long[][] ops) {
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i <= n; i++) near.add(new ArrayList<>());
        for (int[] e : edges) {
            near.get(e[0]).add(e[1]);
            near.get(e[1]).add(e[0]);
        }
        int[] par = new int[n + 1], depth = new int[n + 1], order = new int[n], weight = new int[n + 1];
        int[] heavy = new int[n + 1], head = new int[n + 1], pos = new int[n + 1];
        order[0] = 1;
        int filled = 1;
        for (int k = 0; k < filled; k++) {
            int v = order[k];
            for (int w : near.get(v))
                if (w != par[v]) {
                    par[w] = v;
                    depth[w] = depth[v] + 1;
                    order[filled++] = w;
                }
        }
        Arrays.fill(weight, 1);
        for (int k = n - 1; k > 0; k--) {
            int v = order[k], p = par[v];
            weight[p] += weight[v];
            if (heavy[p] == 0 || weight[v] > weight[heavy[p]]) heavy[p] = v;
        }
        int used = 0;
        for (int v : order)
            if (v == 1 || heavy[par[v]] != v)
                for (int w = v; w != 0; w = heavy[w]) {
                    head[w] = v;
                    pos[w] = used++;
                }
        base = 1;
        while (base < n) base *= 2;
        fwd = new long[2 * base][];
        bwd = new long[2 * base][];
        for (int i = 0; i < 2 * base; i++) fwd[i] = bwd[i] = new long[] {0, 0, c};
        for (int v = 1; v <= n; v++) fwd[base + pos[v]] = bwd[base + pos[v]] = new long[] {a[v], 0, c};
        for (int i = base - 1; i > 0; i--) pull(i);
        List<Long> answers = new ArrayList<>();
        for (long[] op : ops) {
            if (op[0] == 1) {
                int i = base + pos[(int) op[1]];
                fwd[i] = bwd[i] = new long[] {op[2], 0, c};
                while (i > 1) {  // viz: update
                    i /= 2;
                    pull(i);
                }
                continue;
            }
            int u = (int) op[1], v = (int) op[2];
            long x = op[3];
            List<int[]> down = new ArrayList<>();
            while (head[u] != head[v]) {
                if (depth[head[u]] >= depth[head[v]]) {
                    x = run(pos[head[u]], pos[u], x, true);
                    u = par[head[u]];
                } else {
                    down.add(new int[] {pos[head[v]], pos[v]});
                    v = par[head[v]];
                }
            }
            if (pos[u] >= pos[v]) {
                x = run(pos[v], pos[u], x, true);  // viz: upward
            } else {
                x = run(pos[u], pos[v], x, false);  // viz: downward
            }
            for (int k = down.size() - 1; k >= 0; k--) x = run(down.get(k)[0], down.get(k)[1], x, false);
            answers.add(x);
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long c = in.nextLong();
        int q = in.nextInt();
        long[] a = new long[n + 1];
        for (int v = 1; v <= n; v++) a[v] = in.nextLong();
        int[][] edges = new int[n - 1][2];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
        }
        long[][] ops = new long[q][4];
        for (long[] op : ops) {
            op[0] = in.nextLong();
            op[1] = in.nextLong();
            op[2] = in.nextLong();
            if (op[0] == 2) op[3] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long load : foragerLoads(n, c, a, edges, ops)) out.append(load).append('\n');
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
