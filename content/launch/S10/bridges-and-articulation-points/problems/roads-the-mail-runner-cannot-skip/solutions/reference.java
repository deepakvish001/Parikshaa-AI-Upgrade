import java.io.*;
import java.util.*;

public class Main {
    // roads[i] = {u, v} is road i + 1. Return the compulsory road numbers in walking order, or {-1}.
    static int[] mustCross(int n, int s, int t, int[][] roads) {
        int m = roads.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            int u = roads[i][0], v = roads[i][1];
            to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
            to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], par = new int[n + 1], via = new int[n + 1], stack = new int[n];
        java.util.Arrays.fill(via, -1);
        int top = 0, timer = 1;
        stack[top++] = s;
        tin[s] = low[s] = 1;
        while (top > 0) {
            int v = stack[top - 1];
            int e = head[v];
            if (e >= 0) {
                head[v] = nxt[e];
                if (e == (via[v] ^ 1)) continue;
                int u = to[e];
                if (tin[u] == 0) {
                    tin[u] = low[u] = ++timer;
                    par[u] = v;
                    via[u] = e;
                    stack[top++] = u;
                } else low[v] = Math.min(low[v], tin[u]);
            } else {
                top--;
                if (par[v] > 0) low[par[v]] = Math.min(low[par[v]], low[v]);
            }
        }
        if (tin[t] == 0) return new int[] {-1};
        int count = 0;
        for (int v = t; v != s; v = par[v])
            if (low[v] > tin[par[v]]) stack[count++] = via[v] / 2 + 1;  // viz: check
        int[] found = new int[count];
        for (int i = 0; i < count; i++) found[i] = stack[count - 1 - i];
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), s = in.nextInt(), t = in.nextInt();
        int[][] roads = new int[m][2];
        for (int i = 0; i < m; i++) {
            roads[i][0] = in.nextInt();
            roads[i][1] = in.nextInt();
        }
        int[] found = mustCross(n, s, t, roads);
        if (found.length == 1 && found[0] == -1) System.out.println(-1);
        else {
            System.out.println(found.length);
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < found.length; i++) out.append(i > 0 ? " " : "").append(found[i]);
            if (found.length > 0) System.out.println(out);
        }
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
