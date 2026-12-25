import java.io.*;
import java.util.*;

public class Main {
    // clinic.charAt(i - 1) is 'C' when village i has a clinic. Return the risky villages in increasing order.
    static int[] splittingVillages(int n, String clinic, int[][] roads) {
        int m = roads.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            int u = roads[i][0], v = roads[i][1];
            to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
            to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], par = new int[n + 1], top = new int[n + 1];
        int[] mark = new int[n + 1], under = new int[n + 1], parts = new int[n + 1], cut = new int[n + 1];
        int[] stack = new int[n];
        for (int v = 1; v <= n; v++) under[v] = mark[v] = clinic.charAt(v - 1) == 'C' ? 1 : 0;
        int timer = 0;
        for (int root = 1; root <= n; root++) {
            if (tin[root] > 0) continue;
            tin[root] = low[root] = ++timer;
            top[root] = root;
            int size = 0;
            stack[size++] = root;
            while (size > 0) {
                int v = stack[size - 1];
                int e = head[v];
                if (e >= 0) {
                    head[v] = nxt[e];
                    int u = to[e];
                    if (tin[u] == 0) {
                        tin[u] = low[u] = ++timer;
                        par[u] = v;
                        top[u] = root;
                        stack[size++] = u;
                    } else low[v] = Math.min(low[v], tin[u]);
                } else {
                    size--;
                    int p = par[v];
                    if (p == 0) continue;
                    under[p] += under[v];
                    low[p] = Math.min(low[p], low[v]);
                    if (low[v] >= tin[p] && under[v] > 0) {
                        parts[p]++;
                        cut[p] += under[v];
                    }
                }
            }
        }
        int count = 0;
        int[] found = new int[n];
        for (int v = 1; v <= n; v++) {
            int rest = under[top[v]] - mark[v] - cut[v];
            if (parts[v] + (rest > 0 ? 1 : 0) >= 2) found[count++] = v;  // viz: judge
        }
        return java.util.Arrays.copyOf(found, count);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        String clinic = in.next();
        int[][] roads = new int[m][2];
        for (int[] r : roads) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        int[] risky = splittingVillages(n, clinic, roads);
        System.out.println(risky.length);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < risky.length; i++) out.append(i > 0 ? " " : "").append(risky[i]);
        if (risky.length > 0) System.out.println(out);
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
