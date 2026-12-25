import java.io.*;
import java.util.*;

public class Main {
    static int top(int[] group, int x) {
        while (group[x] != x) x = group[x] = group[group[x]];
        return x;
    }

    // Return the first day at whose end at most k roads are lifelines, 0 or -1.
    static int fewLifelinesDay(int n, int k, int[][] old, int[][] plan) {
        int m = old.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            int u = old[i][0], v = old[i][1];
            to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
            to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], par = new int[n + 1], via = new int[n + 1];
        int[] dep = new int[n + 1], stack = new int[n];
        java.util.Arrays.fill(via, -1);
        int size = 0, timer = 1;
        stack[size++] = 1;
        tin[1] = low[1] = 1;
        while (size > 0) {
            int v = stack[size - 1];
            int e = head[v];
            if (e >= 0) {
                head[v] = nxt[e];
                if (e == (via[v] ^ 1)) continue;
                int u = to[e];
                if (tin[u] == 0) {
                    tin[u] = low[u] = ++timer;
                    par[u] = v;
                    via[u] = e;
                    dep[u] = dep[v] + 1;
                    stack[size++] = u;
                } else low[v] = Math.min(low[v], tin[u]);
            } else {
                size--;
                if (par[v] > 0) low[par[v]] = Math.min(low[par[v]], low[v]);
            }
        }
        int[] group = new int[n + 1];
        int lifelines = 0;
        for (int v = 1; v <= n; v++) group[v] = v;
        for (int v = 2; v <= n; v++) {
            if (low[v] > tin[par[v]]) lifelines++;
            else group[v] = par[v];
        }
        if (lifelines <= k) return 0;
        for (int day = 0; day < plan.length; day++) {
            int x = top(group, plan[day][0]), y = top(group, plan[day][1]);
            while (x != y) {
                if (dep[x] < dep[y]) {
                    int swap = x;
                    x = y;
                    y = swap;
                }
                group[x] = par[x];  // viz: merge
                lifelines--;
                x = top(group, x);
            }
            if (lifelines <= k) return day + 1;
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt(), k = in.nextInt();
        int[][] old = new int[m][2], plan = new int[q][2];
        for (int[] r : old) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        for (int[] r : plan) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        System.out.println(fewLifelinesDay(n, k, old, plan));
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
