import java.io.*;
import java.util.*;

public class Main {
    // p[i], c[i] belong to hall i + 1. edges holds {u, v, w} with halls numbered from 1. Return {total, hall}.
    static long[] bestDesk(int n, int[] p, long[] c, int[][] edges) {
        int[] head = new int[n], next = new int[2 * n], to = new int[2 * n], wt = new int[2 * n];
        java.util.Arrays.fill(head, -1);
        int size = 0;
        for (int[] e : edges) {
            int a = e[0] - 1, b = e[1] - 1;
            to[size] = b; wt[size] = e[2]; next[size] = head[a]; head[a] = size++;
            to[size] = a; wt[size] = e[2]; next[size] = head[b]; head[b] = size++;
        }
        int[] parent = new int[n], length = new int[n], order = new int[n];
        parent[0] = -1;
        int filled = 1;
        for (int i = 0; i < filled; i++) {
            int v = order[i];
            for (int k = head[v]; k >= 0; k = next[k]) {
                if (to[k] != parent[v]) {
                    parent[to[k]] = v;
                    length[to[k]] = wt[k];
                    order[filled++] = to[k];
                }
            }
        }
        long people = 0;
        long[] sub = new long[n], down = new long[n], depth = new long[n], walk = new long[n], up = new long[n];
        for (int v = 0; v < n; v++) {
            sub[v] = p[v];
            people += p[v];
        }
        for (int i = 1; i < n; i++) {
            int v = order[i];
            depth[v] = depth[parent[v]] + length[v];
            walk[0] += p[v] * depth[v];
        }
        for (int i = n - 1; i > 0; i--) {
            int v = order[i], above = parent[v];
            sub[above] += sub[v];
            down[above] = Math.max(down[above], Math.max(down[v], length[v] * sub[v]));  // viz: down
        }
        for (int v : order) {
            long first = 0, second = 0;
            for (int k = head[v]; k >= 0; k = next[k]) {
                if (to[k] == parent[v]) continue;
                long value = Math.max(down[to[k]], wt[k] * sub[to[k]]);
                if (value > first) {
                    second = first;
                    first = value;
                } else if (value > second) second = value;
            }
            for (int k = head[v]; k >= 0; k = next[k]) {
                int t = to[k];
                if (t == parent[v]) continue;
                long sibling = Math.max(down[t], wt[k] * sub[t]) == first ? second : first;
                up[t] = Math.max(wt[k] * (people - sub[t]), Math.max(up[v], sibling));
                walk[t] = walk[v] + wt[k] * (people - 2 * sub[t]);  // viz: move
            }
        }
        long[] best = {Long.MAX_VALUE, 0};
        for (int v = 0; v < n; v++) {
            long total = c[v] + walk[v] - Math.max(down[v], up[v]);
            if (total < best[0]) {
                best[0] = total;
                best[1] = v + 1;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        long[] c = new long[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextLong();
        int[][] edges = new int[n - 1][3];
        for (int[] e : edges) {
            e[0] = in.nextInt();
            e[1] = in.nextInt();
            e[2] = in.nextInt();
        }
        long[] best = bestDesk(n, p, c, edges);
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
