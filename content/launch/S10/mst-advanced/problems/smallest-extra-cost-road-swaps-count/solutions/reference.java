import java.io.*;
import java.util.*;

public class Main {
    static int[] joinPath(int[] p, int[] q) {
        if (p[0] < q[0]) { int[] t = p; p = q; q = t; }
        int a = p[0], ca = p[1], b = p[2], cb = p[3];
        if (a == q[0]) {
            ca += q[1];
            if (q[2] > b) { b = q[2]; cb = q[3]; }
            else if (q[2] == b) cb += q[3];
        } else {
            if (q[0] > b) { b = q[0]; cb = q[1]; }
            else if (q[0] == b) cb += q[1];
        }
        return new int[] {a, ca, b, cb};
    }

    // the first n - 1 roads are the plan. Return {rise, number of swaps}.
    static long[] cheapestSwaps(int n, int m, int[] u, int[] v, int[] w) {
        final int levels = 14;
        int[] head = new int[n + 1], next = new int[2 * n], to = new int[2 * n], cost = new int[2 * n];
        Arrays.fill(head, -1);
        int e = 0;
        for (int i = 0; i < n - 1; i++) {
            to[e] = v[i]; cost[e] = w[i]; next[e] = head[u[i]]; head[u[i]] = e++;
            to[e] = u[i]; cost[e] = w[i]; next[e] = head[v[i]]; head[v[i]] = e++;
        }
        int[] empty = {0, 0, 0, 0};
        int[][] up = new int[levels][n + 1];
        int[][][] best = new int[levels][n + 1][];
        Arrays.fill(up[0], 1);
        Arrays.fill(best[0], empty);
        int[] depth = new int[n + 1], order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int h = 0; h < size; h++) {
            int x = order[h];
            for (int k = head[x]; k >= 0; k = next[k]) {
                int y = to[k];
                if (y != up[0][x]) {
                    up[0][y] = x;
                    depth[y] = depth[x] + 1;
                    best[0][y] = new int[] {cost[k], 1, 0, 0};
                    order[size++] = y;
                }
            }
        }
        for (int k = 1; k < levels; k++)
            for (int x = 0; x <= n; x++) {
                up[k][x] = up[k - 1][up[k - 1][x]];
                best[k][x] = joinPath(best[k - 1][x], best[k - 1][up[k - 1][x]]);
            }
        long rise = -1, ways = 0;
        for (int i = n - 1; i < m; i++) {
            int a = u[i], b = v[i], price = w[i];
            int[] path = empty;
            if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
            for (int k = levels - 1; k >= 0; k--)
                if (depth[a] - (1 << k) >= depth[b]) {
                    path = joinPath(path, best[k][a]);
                    a = up[k][a];
                }
            if (a != b) {
                for (int k = levels - 1; k >= 0; k--)
                    if (up[k][a] != up[k][b]) {
                        path = joinPath(path, joinPath(best[k][a], best[k][b]));
                        a = up[k][a];
                        b = up[k][b];
                    }
                path = joinPath(path, joinPath(best[0][a], best[0][b]));
            }
            int top = path[0], count = path[1];  // viz: road
            if (top == price) { top = path[2]; count = path[3]; }
            if (count > 0) {
                if (rise < 0 || price - top < rise) { rise = price - top; ways = count; }
                else if (price - top == rise) ways += count;
            }
        }
        return new long[] {rise, ways};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m], w = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        long[] answer = cheapestSwaps(n, m, u, v, w);
        System.out.println(answer[0] + " " + answer[1]);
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
