import java.io.*;
import java.util.*;

public class Main {
    static int findRoot(int[] group, int x) {
        while (group[x] != x) {
            group[x] = group[group[x]];
            x = group[x];
        }
        return x;
    }

    // roads[j] = {u, v, length}, queries[i] = {s, t}, zones 1..n. Return one answer for each query.
    static long[] minRanges(int n, long[] b, int[][] roads, int[][] queries) {
        int all = 2 * n;
        int[] group = new int[all], parent = new int[all], height = new int[all], depth = new int[all];
        long[] total = new long[all], need = new long[all];
        for (int i = 0; i < all; i++) group[i] = parent[i] = i;
        for (int i = 0; i < n; i++) total[i] = b[i];
        Arrays.sort(roads, (a, c) -> Integer.compare(a[2], c[2]));
        int node = n;
        for (int[] r : roads) {
            int x = findRoot(group, r[0] - 1), y = findRoot(group, r[1] - 1);
            if (x == y) continue;
            total[node] = total[x] + total[y];  // viz: merge
            height[node] = r[2];
            group[x] = group[y] = parent[x] = parent[y] = node;
            node++;
        }
        for (int x = node - 1; x >= 0; x--) {
            int p = parent[x];
            if (p != x) {
                depth[x] = depth[p] + 1;
                need[x] = Math.max(0L, height[p] - total[x]);
            }
        }
        int LOG = 16;
        int[][] up = new int[LOG][node];
        long[][] most = new long[LOG][node];
        for (int x = 0; x < node; x++) {
            up[0][x] = parent[x];
            most[0][x] = need[x];
        }
        for (int k = 1; k < LOG; k++)
            for (int x = 0; x < node; x++) {
                up[k][x] = up[k - 1][up[k - 1][x]];
                most[k][x] = Math.max(most[k - 1][x], most[k - 1][up[k - 1][x]]);
            }
        long[] out = new long[queries.length];
        for (int i = 0; i < queries.length; i++) {
            int x = queries[i][0] - 1, y = queries[i][1] - 1;
            long best = 0;
            if (x != y && findRoot(group, x) != findRoot(group, y)) best = -1;
            else if (x != y) {
                for (int k = LOG - 1; k >= 0; k--) {
                    if (depth[x] - (1 << k) >= depth[y]) {
                        best = Math.max(best, most[k][x]);
                        x = up[k][x];
                    }
                    if (depth[y] - (1 << k) >= depth[x]) y = up[k][y];
                }
                for (int k = LOG - 1; k >= 0; k--)
                    if (up[k][x] != up[k][y]) {
                        best = Math.max(best, most[k][x]);
                        x = up[k][x];
                        y = up[k][y];
                    }
                best = Math.max(best, need[x]);
            }
            out[i] = best;  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), q = in.nextInt();
        long[] b = new long[n];
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        int[][] roads = new int[m][3];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < 3; j++) roads[i][j] = in.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 2; j++) queries[i][j] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (long v : minRanges(n, b, roads, queries)) sb.append(v).append('\n');
        System.out.print(sb);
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
