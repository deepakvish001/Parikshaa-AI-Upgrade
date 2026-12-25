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

    // choices[i] = {u, v} of actor i + 1; clashes holds {c, d}. Return the pagdi of every actor, or an empty array.
    static int[] pickPagdis(int n, int k, int[][] choices, int[][] clashes) {
        int[] tail = new int[12 * n + 2 * clashes.length], head = new int[tail.length];
        int[] last = new int[k + 1];
        Arrays.fill(last, -1);
        int m = 0, fresh = n;
        for (int i = 0; i < n; i++) {
            for (int side = 0; side < 2; side++) {
                int take = 2 * i + side, c = choices[i][side], seen = 2 * fresh++;
                m = implies(tail, head, m, take, seen);
                if (last[c] >= 0) {
                    m = implies(tail, head, m, last[c], seen);
                    m = implies(tail, head, m, last[c], take ^ 1);
                }
                last[c] = seen;  // viz: chain
            }
        }
        for (int[] s : clashes)
            if (last[s[0]] >= 0 && last[s[1]] >= 0) m = implies(tail, head, m, last[s[0]], last[s[1]] ^ 1);
        int[] comp = components(2 * fresh, m, tail, head);
        for (int v = 0; v < fresh; v++)
            if (comp[2 * v] == comp[2 * v + 1]) return new int[0];
        int[] picked = new int[n];
        for (int i = 0; i < n; i++) picked[i] = comp[2 * i] < comp[2 * i + 1] ? choices[i][0] : choices[i][1];
        return picked;
    }

    static int implies(int[] tail, int[] head, int m, int p, int q) {
        tail[m] = p;
        head[m++] = q;
        tail[m] = q ^ 1;
        head[m++] = p ^ 1;
        return m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), r = in.nextInt();
        int[][] choices = new int[n][2], clashes = new int[r][2];
        for (int[] c : choices) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        for (int[] c : clashes) {
            c[0] = in.nextInt();
            c[1] = in.nextInt();
        }
        int[] picked = pickPagdis(n, k, choices, clashes);
        if (picked.length == 0) {
            System.out.println("NO");
            return;
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < picked.length; i++) out.append(i > 0 ? " " : "").append(picked[i]);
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
