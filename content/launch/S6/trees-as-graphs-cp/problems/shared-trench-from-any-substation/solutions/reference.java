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

    static int[] depth, dist;
    static int[][] jump;

    static int meet(int x, int y) {
        if (depth[x] < depth[y]) {
            int z = x;
            x = y;
            y = z;
        }
        int gap = depth[x] - depth[y];
        for (int k = 0; k < 15; k++)
            if ((gap >> k & 1) == 1) x = jump[k][x];
        if (x == y) return x;
        for (int k = 14; k >= 0; k--)
            if (jump[k][x] != jump[k][y]) {
                x = jump[k][x];
                y = jump[k][y];
            }
        return jump[0][x];
    }

    static int metres(int x, int y) {
        return dist[x] + dist[y] - 2 * dist[meet(x, y)];
    }

    static int[] sharedTrench(int n, int[] u, int[] v, int[] w, int[] s, int[] a, int[] b) {
        int[][] t = rootTree(n, 1, u, v, w);
        depth = new int[n + 1];
        dist = new int[n + 1];
        for (int i = 1; i < n; i++) {
            int x = t[0][i];
            depth[x] = depth[t[1][x]] + 1;
            dist[x] = dist[t[1][x]] + t[2][x];
        }
        jump = new int[15][];
        jump[0] = t[1];
        for (int k = 1; k < 15; k++) {
            jump[k] = new int[n + 1];
            for (int x = 0; x <= n; x++) jump[k][x] = jump[k - 1][jump[k - 1][x]];
        }
        int[] answer = new int[s.length];
        for (int i = 0; i < s.length; i++) {
            int total = metres(s[i], a[i]) + metres(s[i], b[i]);
            answer[i] = (total - metres(a[i], b[i])) / 2;  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] u = new int[n - 1], v = new int[n - 1], w = new int[n - 1];
        int[] s = new int[q], a = new int[q], b = new int[q];
        for (int i = 0; i < n - 1; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        for (int i = 0; i < q; i++) {
            s[i] = in.nextInt();
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : sharedTrench(n, u, v, w, s, a, b)) out.append(x).append('\n');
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
