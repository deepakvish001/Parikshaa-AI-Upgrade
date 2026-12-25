import java.io.*;
import java.util.*;

public class Main {
    // Component number of every node; a component is numbered after all the ones it reaches.
    static int[] components(int nodes, int m, int[] tail, int[] head) {
        int[] start = new int[nodes + 1], to = new int[m], edge = new int[nodes];
        for (int e = 0; e < m; e++) start[tail[e] + 1]++;
        for (int u = 0; u < nodes; u++) start[u + 1] += start[u];
        for (int u = 0; u < nodes; u++) edge[u] = start[u];
        for (int e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
        for (int u = 0; u < nodes; u++) edge[u] = start[u];
        int[] seen = new int[nodes], low = new int[nodes], comp = new int[nodes], held = new int[nodes], work = new int[nodes];
        Arrays.fill(comp, -1);
        int timer = 0, parts = 0, kept = 0;
        for (int root = 0; root < nodes; root++) {
            if (seen[root] != 0) continue;
            int depth = 0;
            work[depth++] = root;
            while (depth > 0) {
                int u = work[depth - 1];
                if (seen[u] == 0) {
                    seen[u] = low[u] = ++timer;
                    held[kept++] = u;
                }
                if (edge[u] < start[u + 1]) {
                    int v = to[edge[u]++];
                    if (seen[v] == 0) work[depth++] = v;
                    else if (comp[v] < 0) low[u] = Math.min(low[u], seen[v]);
                    continue;
                }
                depth--;
                if (depth > 0) low[work[depth - 1]] = Math.min(low[work[depth - 1]], low[u]);
                if (low[u] == seen[u]) {
                    int w;
                    do {
                        w = held[--kept];
                        comp[w] = parts;
                    } while (w != u);
                    parts++;
                }
            }
        }
        return comp;
    }

    static final int YES = -1, NO = -2;
    static int[] tail, head;
    static int used, width;
    static boolean broken;

    static int atLeast(int i, int v) {
        return v <= 1 ? YES : v > width ? NO : 2 * (i * (width - 1) + v - 2);
    }

    static int neg(int p) {
        return p < 0 ? -3 - p : p ^ 1;
    }

    static void either(int p, int q) {
        if (p == YES || q == YES) return;
        if (p == NO && q == NO) {
            broken = true;
            return;
        }
        if (p == NO) p = q;
        if (q == NO) q = p;
        tail[used] = p ^ 1;
        head[used++] = q;
        tail[used] = q ^ 1;
        head[used++] = p;
    }

    // rules holds {t, a, b, x, y} with lamps numbered from 1. Return the levels, or an empty array if there are none.
    static int[] lampLevels(int n, int K, int[][] rules) {
        width = K;
        used = 0;
        broken = false;
        tail = new int[2 * (n + rules.length) * K + 2];
        head = new int[tail.length];
        for (int i = 0; i < n; i++)
            for (int v = 2; v < K; v++) either(neg(atLeast(i, v + 1)), atLeast(i, v));
        for (int[] r : rules) {  // viz: rule
            int t = r[0], a = r[1] - 1, b = r[2] - 1, x = r[3], y = r[4];
            if (t == 4) {
                either(atLeast(a, x), neg(atLeast(b, y + 1)));
            } else {
                for (int v = 1; v <= K; v++) {
                    if (t == 1) either(neg(atLeast(a, v)), neg(atLeast(b, x - v + 1)));
                    else if (t == 2) either(atLeast(a, v + 1), atLeast(b, x - v));
                    else either(neg(atLeast(a, v)), atLeast(b, v - x));
                }
            }
        }
        int[] comp = components(2 * n * (K - 1), used, tail, head);
        if (broken) return new int[0];
        for (int v = 0; v < comp.length; v += 2)
            if (comp[v] == comp[v + 1]) return new int[0];
        int[] levels = new int[n];
        for (int i = 0; i < n; i++) {
            int level = 1;
            for (int v = 2; v <= K; v++)
                if (comp[atLeast(i, v)] < comp[atLeast(i, v) + 1]) level++;
            levels[i] = level;  // viz: read
        }
        return levels;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), K = in.nextInt(), m = in.nextInt();
        int[][] rules = new int[m][5];
        for (int[] r : rules)
            for (int j = 0; j < 5; j++) r[j] = in.nextInt();
        int[] levels = lampLevels(n, K, rules);
        if (levels.length == 0) {
            System.out.println("NO");
            return;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < levels.length; i++) out.append(i > 0 ? " " : "").append(levels[i]);
        System.out.println(out);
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
