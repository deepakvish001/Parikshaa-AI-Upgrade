import java.io.*;
import java.util.*;

public class Main {
    // Return a string with '1' or '0' for every road, in the order of the roads.
    static String oddRoundRoads(int n, int[][] roads) {
        int m = roads.length;
        int[] head = new int[n + 1], nxt = new int[2 * m], to = new int[2 * m];
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            int u = roads[i][0], v = roads[i][1];
            to[2 * i] = v; nxt[2 * i] = head[u]; head[u] = 2 * i;
            to[2 * i + 1] = u; nxt[2 * i + 1] = head[v]; head[v] = 2 * i + 1;
        }
        int[] tin = new int[n + 1], low = new int[n + 1], par = new int[n + 1], dep = new int[n + 1];
        int[] stack = new int[n], order = new int[n];
        int seen = 0;
        for (int root = 1; root <= n; root++) {
            if (tin[root] > 0) continue;
            order[seen++] = root;
            tin[root] = low[root] = seen;
            int size = 0;
            stack[size++] = root;
            while (size > 0) {
                int v = stack[size - 1];
                int e = head[v];
                if (e >= 0) {
                    head[v] = nxt[e];
                    int u = to[e];
                    if (tin[u] == 0) {
                        order[seen++] = u;
                        tin[u] = low[u] = seen;
                        par[u] = v;
                        dep[u] = dep[v] + 1;
                        stack[size++] = u;
                    } else low[v] = Math.min(low[v], tin[u]);
                } else {
                    size--;
                    if (par[v] > 0) low[par[v]] = Math.min(low[par[v]], low[v]);
                }
            }
        }
        int[] group = new int[n + 1];
        for (int v : order) {
            int p = par[v];
            if (p > 0) group[v] = low[v] >= tin[p] ? v : group[p];  // viz: block
        }
        boolean[] odd = new boolean[n + 1];
        for (int[] r : roads) {
            int a = r[0], b = r[1];
            if ((dep[a] - dep[b]) % 2 == 0) odd[group[tin[a] > tin[b] ? a : b]] = true;  // viz: parity
        }
        char[] answer = new char[m];
        for (int i = 0; i < m; i++) {
            int a = roads[i][0], b = roads[i][1];
            answer[i] = odd[group[tin[a] > tin[b] ? a : b]] ? '1' : '0';
        }
        return new String(answer);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] roads = new int[m][2];
        for (int[] r : roads) {
            r[0] = in.nextInt();
            r[1] = in.nextInt();
        }
        String answer = oddRoundRoads(n, roads);
        int ones = 0;
        for (int i = 0; i < m; i++) if (answer.charAt(i) == '1') ones++;
        System.out.println(ones);
        if (m > 0) System.out.println(answer);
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
