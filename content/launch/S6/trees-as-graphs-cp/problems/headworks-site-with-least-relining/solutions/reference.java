import java.io.*;
import java.util.*;

public class Main {
    // Returns {order from the root, parent, value of the edge to the parent}.
    static int[][] rootTree(int n, int root, int[] u, int[] v, int[] w) {
        int[] head = new int[n + 1], nxt = new int[2 * n], to = new int[2 * n], val = new int[2 * n];
        Arrays.fill(head, -1);
        int m = 0;
        for (int i = 0; i < n - 1; i++) {
            int c = w == null ? 1 : w[i];
            to[m] = v[i]; val[m] = c; nxt[m] = head[u[i]]; head[u[i]] = m++;
            to[m] = u[i]; val[m] = c; nxt[m] = head[v[i]]; head[v[i]] = m++;
        }
        int[] order = new int[n], par = new int[n + 1], up = new int[n + 1];
        order[0] = root;
        int tail = 1;
        for (int h = 0; h < tail; h++) {
            int x = order[h];
            for (int e = head[x]; e >= 0; e = nxt[e]) {
                int y = to[e];
                if (y != par[x]) {
                    par[y] = x;
                    up[y] = val[e];
                    order[tail++] = y;
                }
            }
        }
        return new int[][] {order, par, up};
    }

    static int[] bestSite(int n, int[] sites, int[] u, int[] v, int[] len) {
        int[] id = new int[u.length];
        for (int i = 0; i < id.length; i++) id[i] = i + 1;
        int[][] t = rootTree(n, 1, u, v, id);
        int[] cost = new int[n + 1];
        for (int k = 1; k < n; k++) {
            int x = t[0][k], i = t[2][x] - 1;
            if (v[i] == t[1][x]) cost[1] += len[i];
        }
        for (int k = 1; k < n; k++) {
            int x = t[0][k], i = t[2][x] - 1;
            int step = u[i] == t[1][x] ? len[i] : -len[i];
            cost[x] = cost[t[1][x]] + step;  // viz: move
        }
        int site = sites[0];
        for (int s : sites)
            if (cost[s] < cost[site] || (cost[s] == cost[site] && s < site)) site = s;
        return new int[] {site, cost[site]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] sites = new int[k], u = new int[n - 1], v = new int[n - 1], len = new int[n - 1];
        for (int i = 0; i < k; i++) sites[i] = in.nextInt();
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            len[i] = in.nextInt();
        }
        int[] best = bestSite(n, sites, u, v, len);
        System.out.println(best[0] + " " + best[1]);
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
