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

    // rules holds {a, b, k} with people numbered from 1. Return the duties, or "" if there is no plan.
    static String dutyPlan(int n, String blocked, int[][] rules) {
        String[] mine = new String[n];
        for (int i = 0; i < n; i++) {
            char c = blocked.charAt(i);
            mine[i] = c == 'L' ? "SC" : c == 'S' ? "LC" : "LS";
        }
        int[] tail = new int[rules.length * 12 + 1], head = new int[rules.length * 12 + 1];
        int m = 0;
        for (int[] r : rules) {  // viz: rule
            int a = r[0] - 1, b = r[1] - 1;
            for (int d = 0; d < 3; d++) {
                char duty = "LSC".charAt(d);
                int x = mine[a].charAt(0) == duty ? 2 * a : mine[a].charAt(1) == duty ? 2 * a + 1 : -1;
                int y = mine[b].charAt(0) == duty ? 2 * b : mine[b].charAt(1) == duty ? 2 * b + 1 : -1;
                if (r[2] == 1) {
                    int[][] pairs = {{x, y}, {y, x}};
                    for (int[] pq : pairs) {
                        int p = pq[0], q = pq[1];
                        if (p >= 0 && q >= 0) {
                            tail[m] = p;
                            head[m++] = q;
                            tail[m] = q ^ 1;
                            head[m++] = p ^ 1;
                        } else if (p >= 0) {
                            tail[m] = p;
                            head[m++] = p ^ 1;
                        }
                    }
                } else if (x >= 0 && y >= 0) {
                    tail[m] = x;
                    head[m++] = y ^ 1;
                    tail[m] = y;
                    head[m++] = x ^ 1;
                }
            }
        }
        int[] comp = components(2 * n, m, tail, head);
        StringBuilder plan = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (comp[2 * i] == comp[2 * i + 1]) return "";
            plan.append(mine[i].charAt(comp[2 * i] < comp[2 * i + 1] ? 0 : 1));  // viz: pick
        }
        return plan.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String blocked = in.next();
        int[][] rules = new int[m][3];
        for (int[] r : rules)
            for (int j = 0; j < 3; j++) r[j] = in.nextInt();
        String plan = dutyPlan(n, blocked, rules);
        System.out.println(plan.isEmpty() ? "NO" : plan);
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
